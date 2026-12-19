---
permalink: /
title: ""
author_profile: false
single_column: true
redirect_from:
  - /about/
  - /about.html
---

<section id="about" class="home-hero">
  <div class="home-profile">
    <img class="home-profile__photo" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="{{ site.author.name }}" width="188" height="188" />
    <h1>{{ site.author.name }} <span lang="zh-CN">(钟晨)</span></h1>
    <p class="home-profile__affiliation">Wuhan University</p>
    <div class="home-socials">
      <a href="mailto:{{ site.author.email }}" aria-label="Email" title="Email">
        <i class="fas fa-envelope" aria-hidden="true"></i>
      </a>
      <a href="https://github.com/{{ site.author.github }}" aria-label="GitHub" title="GitHub">
        <i class="fab fa-github" aria-hidden="true"></i>
      </a>
      <a href="{{ site.author.googlescholar | escape }}" aria-label="Google Scholar" title="Google Scholar">
        <i class="fas fa-graduation-cap" aria-hidden="true"></i>
      </a>
    </div>
  </div>
  <div class="home-intro">
    <p>👋 I'm Chen Zhong, an M.S. student at <a href="https://liesmars.whu.edu.cn/">LIESMARS</a>, <a href="https://www.whu.edu.cn/">Wuhan University</a>, advised by Prof. <a href="https://prowdiy.github.io/weihe.github.io/">Wei He</a>. I received my B.S. from Wuhan University in 2025. <a class="scholar-badge" href="{{ site.author.googlescholar | escape }}" aria-label="Google Scholar citations: {{ site.data.scholar.citations }}, recorded {{ site.data.scholar.observed_on }}" title="Google Scholar citations recorded {{ site.data.scholar.observed_on }}"><i class="fas fa-graduation-cap" aria-hidden="true"></i><span>Citations</span><strong id="scholar-citation-count">{{ site.data.scholar.citations }}</strong></a></p>
    <p>🔍 I'm interested in making vision-language models <strong>easier to evaluate, more efficient, and able to improve over time</strong>.</p>
    <ul class="home-intro__interests">
      <li><strong class="interest-data">Datasets &amp; Evaluation:</strong> Building datasets and benchmarks to understand model capabilities.</li>
      <li><strong class="interest-efficiency">Efficient Inference:</strong> Reducing visual tokens and inference costs.</li>
      <li><strong class="interest-evolution">Self-Evolving Models:</strong> Exploring recursive improvement and adaptation.</li>
    </ul>
  </div>
</section>

<section id="news" class="home-section">
  <div class="home-heading"><h2 id="news-title"><span aria-hidden="true">📰</span> News</h2></div>
  {% assign dive = site.publications | where: 'short_title', 'DIVE' | first %}
  {% assign cogvis = site.publications | where: 'short_title', 'CogVis' | first %}
  {% assign quake = site.publications | where: 'short_title', 'QUAKE-CD' | first %}
  {% assign sensebench = site.publications | where: 'short_title', 'SenseBench' | first %}
  <ol class="news-timeline" id="news-list" aria-labelledby="news-title">
    <li><time datetime="2026-12">Dec 2026</time><span><a href="{{ dive.link | escape }}">DIVE</a>, <a href="{{ cogvis.link | escape }}">CogVis</a>, and <a href="{{ quake.link | escape }}">QUAKE-CD</a> were accepted to <strong>AAAI&nbsp;2027</strong>!</span></li>
    <li><time datetime="2026-09">Sep 2026</time><span><a href="{{ sensebench.link | escape }}">SenseBench</a> was accepted to <strong>NeurIPS&nbsp;2026</strong>!</span></li>
    <li><time datetime="2026-05">May 2026</time><span>I was awarded Global Runner-up in the <strong>CVPR 2026 MONTI Open Challenge</strong>.</span></li>
    <li><time datetime="2025-09">Sep 2025</time><span>I joined LIESMARS, Wuhan University as an M.S. student.</span></li>
  </ol>
</section>

<section id="publications" class="home-section">
  <div class="home-heading">
    <h2><span aria-hidden="true">📚</span> Selected Publications</h2>
    <div class="publication-heading__actions">
      <a href="{{ site.author.googlescholar | escape }}"><span class="scholar-prefix">Full list on </span>Google Scholar <span aria-hidden="true">↗</span></a>
      <div class="publication-view" id="publication-view" role="group" aria-label="Publication display" hidden>
        <button type="button" data-view="cards" aria-pressed="true"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="2.5" width="6" height="6" rx="1"/><rect x="11.5" y="2.5" width="6" height="6" rx="1"/><rect x="2.5" y="11.5" width="6" height="6" rx="1"/><rect x="11.5" y="11.5" width="6" height="6" rx="1"/></svg> Cards</button>
        <button type="button" data-view="list" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 4h1M2.5 10h1M2.5 16h1M7 4h10.5M7 10h10.5M7 16h10.5"/></svg> List</button>
      </div>
    </div>
  </div>
  {% assign publications = site.publications | sort: 'order' %}
  {% for post in publications %}
    {% include publication-card.html post=post %}
  {% endfor %}
  <p class="publication-note"><sup>*</sup> Equal contribution. <sup>†</sup> Corresponding author.</p>

<dialog class="publication-image-dialog" id="publication-image-dialog" aria-label="Publication illustration">
  <button type="button" class="publication-image-dialog__close" aria-label="Close image">×</button>
  <img alt="" />
</dialog>

<dialog class="publication-citation-dialog" id="publication-citation-dialog" aria-labelledby="citation-dialog-heading" aria-describedby="citation-dialog-paper">
  <div class="publication-citation-dialog__header">
    <div><h2 id="citation-dialog-heading">Citation</h2><p id="citation-dialog-paper"></p></div>
    <button type="button" class="publication-citation-dialog__close" aria-label="Close citation">×</button>
  </div>
  <div class="publication-citation-dialog__formats" role="group" aria-label="Citation format">
    <button type="button" data-citation-format="bibtex" aria-pressed="true">BibTeX</button>
    <button type="button" data-citation-format="formatted" aria-pressed="false">Citation</button>
  </div>
  <pre><code></code></pre>
  <div class="publication-citation-dialog__footer"><span role="status" aria-live="polite"></span><button type="button" class="publication-citation-dialog__copy">Copy</button></div>
</dialog>
</section>

<section id="education" class="home-section">
  <div class="home-heading"><h2><span aria-hidden="true">🎓</span> Education</h2></div>
  <div class="edu-card">
    <div class="edu-card__logo">
      <img src="{{ '/images/institutions/whu.webp' | relative_url }}" alt="" loading="lazy" />
    </div>
    <div class="edu-card__body">
      <h3 class="edu-card__school"><a href="https://www.whu.edu.cn/">Wuhan University</a></h3>
      <div class="edu-card__degree">
        <div class="edu-card__line"><strong>M.S. in Surveying and Mapping Engineering</strong><span class="edu-card__date">2025.09 – 2027 (expected)</span></div>
        <div class="edu-card__meta">LIESMARS · EVA Group · Advisor: Prof. <a href="https://prowdiy.github.io/weihe.github.io/">Wei He</a></div>
      </div>
    </div>
  </div>
  <div class="edu-card">
    <div class="edu-card__logo">
      <img src="{{ '/images/institutions/whu.webp' | relative_url }}" alt="" loading="lazy" />
    </div>
    <div class="edu-card__body">
      <h3 class="edu-card__school"><a href="https://www.whu.edu.cn/">Wuhan University</a></h3>
      <div class="edu-card__degree">
        <div class="edu-card__line"><strong>B.S. in Electronic Information Engineering</strong><span class="edu-card__date">2021.09 – 2025.06</span></div>
        <div class="edu-card__meta">School of Electronic Information</div>
      </div>
    </div>
  </div>
</section>

<section id="honors" class="home-section">
  <div class="home-heading"><h2><span aria-hidden="true">🏆</span> Honors &amp; Awards</h2></div>
  <ul class="honors-list">
    <li><time datetime="2026">2026</time><div><strong>Global Runner-up / Oral Presentation</strong><span>CVPR 2026 MONTI Open Challenge</span></div></li>
    <li><time datetime="2025">2025</time><div><strong>Outstanding Undergraduate Graduate</strong><span>Wuhan University</span></div></li>
    <li><time datetime="2024">2024</time><div><strong>National Silver Award</strong><span>China International College Students' Innovation Competition</span></div></li>
  </ul>
</section>

<section id="service" class="home-section">
  <div class="home-heading"><h2><span aria-hidden="true">🤝</span> Service &amp; Teaching</h2></div>
  <dl class="service-list">
    <div>
      <dt>Reviewer</dt>
      <dd><span>Journals: IEEE Access; IEEE Transactions on Geoscience and Remote Sensing (TGRS).</span><span>Conferences: CVPR; NeurIPS; AAAI; ECCV.</span></dd>
    </div>
    <div>
      <dt>Teaching Assistant</dt>
      <dd>Communication Principles Laboratory (Undergraduate Course), Fall 2025.</dd>
    </div>
  </dl>
</section>
