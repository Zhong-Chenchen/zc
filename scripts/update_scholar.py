"""Update the public Scholar citation snapshot on the isolated metrics branch."""
import base64
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
import os
from urllib.parse import urlencode
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

SCHOLAR_ID = 'BdKBMBgAAAAJ'
BRANCH = 'scholar-metrics'
DATA_PATH = '_data/scholar.json'
SCHOLAR_URL = 'https://scholar.google.com/citations?' + urlencode({'user': SCHOLAR_ID, 'hl': 'en'})
ARCHIVE_URL = 'https://web.archive.org/save/' + SCHOLAR_URL
REQUEST_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 '
                  '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
}


class ScholarParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.table = False
        self.name = False
        self.cell = False
        self.profile_name = ''
        self.values = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id') == 'gsc_prf_in':
            self.name = True
        if tag == 'table' and attrs.get('id') == 'gsc_rsb_st':
            self.table = True
        if self.table and tag == 'td' and 'gsc_rsb_std' in attrs.get('class', '').split():
            self.cell = True
            self.values.append('')

    def handle_data(self, data):
        if self.name:
            self.profile_name += data
        if self.cell:
            self.values[-1] += data

    def handle_endtag(self, tag):
        if tag == 'div' and self.name:
            self.name = False
        if self.table and tag == 'td':
            self.cell = False
        if self.table and tag == 'table':
            self.table = False


def parse_citations(html):
    parser = ScholarParser()
    parser.feed(html)
    if ' '.join(parser.profile_name.split()) != 'Chen Zhong' or len(parser.values) != 6:
        raise ValueError('Scholar response did not contain the expected profile and metrics table')
    count = parser.values[0].strip().replace(',', '')
    if not count.isascii() or not count.isdigit():
        raise ValueError('Scholar citation count was not an integer')
    return int(count)


def fetch_html(url, timeout=30):
    request = Request(url, headers=REQUEST_HEADERS)
    with urlopen(request, timeout=timeout) as response:
        return response.read().decode('utf-8', errors='replace')


def fetch_scholar():
    try:
        return parse_citations(fetch_html(SCHOLAR_URL))
    except (HTTPError, URLError, ValueError) as error:
        print(f'Google Scholar request failed ({error}); using Internet Archive')
    return parse_citations(fetch_html(ARCHIVE_URL, timeout=60))


def github_request(url, token, payload=None):
    headers = {'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + token,
               'User-Agent': 'scholar-citations-update', 'X-GitHub-Api-Version': '2022-11-28'}
    data = None
    if payload is not None:
        data = json.dumps(payload).encode('utf-8')
        headers['Content-Type'] = 'application/json'
    request = Request(url, data=data, headers=headers, method='PUT' if data else 'GET')
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def main():
    count = fetch_scholar()
    repository = os.environ['GITHUB_REPOSITORY']
    token = os.environ['GITHUB_TOKEN']
    url = f'https://api.github.com/repos/{repository}/contents/{DATA_PATH}'
    current = github_request(url + '?ref=' + BRANCH, token)
    old = json.loads(base64.b64decode(current['content']).decode('utf-8'))
    if old.get('citations') == count:
        print(f'Citation count unchanged: {count}')
        return
    data = {'citations': count, 'observed_on': datetime.now(timezone.utc).date().isoformat()}
    content = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    payload = {'message': 'Update Google Scholar citation snapshot', 'branch': BRANCH,
               'sha': current['sha'], 'content': base64.b64encode(content.encode()).decode()}
    github_request(url, token, payload)
    print(f'Citation snapshot updated: {count}')


if __name__ == '__main__':
    main()
