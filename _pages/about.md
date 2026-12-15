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
    <img class="home-profile__photo" src="{{ '/images/zhongchen-youhua.png' | relative_url }}" alt="Chen Zhong" />
    <div class="home-profile__name">Chen Zhong 钟晨</div>
    <div class="home-profile__affiliation">Wuhan University · LIESMARS</div>
    <p class="home-profile__tagline">Efficient vision-language models for remote sensing.</p>
    <div class="home-socials">
      <a href="mailto:chen_zhong@whu.edu.cn" aria-label="Email" title="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a>
      <a href="https://github.com/{{ site.author.github }}" aria-label="GitHub" title="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
      <a href="{{ site.author.googlescholar }}" aria-label="Google Scholar" title="Google Scholar"><i class="fas fa-graduation-cap" aria-hidden="true"></i></a>
    </div>
  </div>
  <div class="home-intro">
    <p>👋 Hi! I am Chen Zhong (钟晨), currently pursuing an M.S. degree at LIESMARS, <a class="home-intro__plain-link" href="https://www.whu.edu.cn/">Wuhan University</a>, advised by Prof. <a href="https://prowdiy.github.io/weihe.github.io/">Wei He</a>. 🎓 Previously, I received my B.S. degree in Electronic Information Engineering from the School of Electronic Information, Wuhan University in 2025.</p>
    <p><strong>🔍 Research interests</strong></p>
    <ul class="research-list">
      <li><strong class="research-vlm">Vision-Language Models</strong> — efficient inference, visual-token pruning, training-free methods.</li>
      <li><strong class="research-rs">Remote Sensing</strong> — low-level visual perception, high-level visual interpretation.</li>
      <li><strong class="research-eval">Multimodal Evaluation</strong> — benchmark design and systematic evaluation of VLMs.</li>
    </ul>
    <aside class="home-callout"><strong>Open to research collaborations</strong><p>I am always happy to discuss research ideas on vision-language models, remote sensing, and efficient multimodal inference. Feel free to reach out by email.</p></aside>
  </div>
</section>

<section id="news" class="home-section">
  <h1>📰 News</h1>
  <ol class="news-timeline">
    <li><time datetime="2026-12-02">2026-12-02</time><span>📄 Three papers accepted to AAAI 2027!</span></li>
    <li><time datetime="2026-09-25">2026-09-25</time><span>📄 One paper accepted to NeurIPS 2026!</span></li>
    <li><time datetime="2026-05">2026-05</time><span>🏆 Awarded Global Runner-up in the CVPR 2026 MONTI Open Challenge.</span></li>
    <li><time datetime="2025-09">2025-09</time><span>🎓 Joined LIESMARS, Wuhan University as an M.S. student.</span></li>
  </ol>
</section>

<section id="publications" class="home-section">
  <h1>📚 Selected Publications</h1>
  <div class="publication-heading"><span><sup>*</sup> Equal contribution. <sup>†</sup> Corresponding author.</span><a href="{{ site.author.googlescholar }}">Full list on Google Scholar</a></div>
  {% assign publications = site.publications | sort: 'order' %}
  {% for post in publications %}
    {% include publication-card.html post=post %}
  {% endfor %}
</section>

<section id="education" class="home-section">
  <h1>🎓 Education</h1>
  <div class="edu-card">
    <div class="edu-card__logo">
      <img src="{{ '/images/institutions/whu.webp' | relative_url }}" alt="Wuhan University" />
    </div>
    <div class="edu-card__body">
      <h2 class="edu-card__school"><a href="https://www.whu.edu.cn/">Wuhan University <span>| 武汉大学</span></a></h2>
      <div class="edu-card__degree">
        <div class="edu-card__line"><strong>M.S. in Surveying and Mapping Engineering</strong><span class="edu-card__date">2025.09 – 2027 (expected)</span></div>
        <div class="edu-card__meta">LIESMARS · EVA Group · Advisor: Prof. <a href="https://prowdiy.github.io/weihe.github.io/">Wei He</a></div>
      </div>
    </div>
  </div>
  <div class="edu-card">
    <div class="edu-card__logo">
      <img src="{{ '/images/institutions/whu.webp' | relative_url }}" alt="Wuhan University" />
    </div>
    <div class="edu-card__body">
      <h2 class="edu-card__school"><a href="https://www.whu.edu.cn/">Wuhan University <span>| 武汉大学</span></a></h2>
      <div class="edu-card__degree">
        <div class="edu-card__line"><strong>B.S. in Electronic Information Engineering</strong><span class="edu-card__date">2021.09 – 2025.06</span></div>
        <div class="edu-card__meta">School of Electronic Information</div>
      </div>
    </div>
  </div>
</section>

<section id="honors" class="home-section">
  <h1>🏆 Honors and Awards</h1>
  <ul>
    <li>2026 — Global Runner-up / Oral Presentation, CVPR 2026 MONTI Open Challenge, CVPR 2026 MONTI 开放挑战赛全球亚军/口头报告.</li>
    <li>2026 — National Silver Award, China International College Students' Innovation Competition, 中国国际大学生创新大赛国家级银奖.</li>
    <li>2025 — Outstanding Undergraduate Graduate, Wuhan University, 武汉大学优秀本科毕业生.</li>
  </ul>
</section>
