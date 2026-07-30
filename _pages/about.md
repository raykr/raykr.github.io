---
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<section class="home-hero">
  <p class="eyebrow">Trustworthy AI · Intelligent Control</p>
  <h1>Building reliable intelligence for safety-critical systems.</h1>
  <p class="home-intro">
    I am a Ph.D. student at the State Key Laboratory of Software Development
    Environment and the School of Computer Science and Engineering,
    <a href="https://ev.buaa.edu.cn/">Beihang University</a>, advised by
    Prof. Ke Xu and Prof. Xianglong Liu.
  </p>
  <p class="home-intro">
    My research connects trustworthy generative AI, autonomous-driving safety,
    multi-agent reinforcement learning, and optimal control.
  </p>
  <div class="hero-actions">
    <a class="btn btn--primary" href="/publications/">View publications</a>
    <a class="btn btn--quiet" href="https://scholar.google.com/citations?user=9ir6I20AAAAJ">Google Scholar</a>
  </div>
</section>

<section class="home-section">
  <div class="section-heading">
    <p class="eyebrow">Research</p>
    <h2>Four connected directions</h2>
  </div>
  <div class="research-grid">
    <article class="research-card">
      <span>01</span>
      <h3>Trustworthy Generative AI</h3>
      <p>Attacks, defenses, alignment, and safety evaluation for text-to-image, text-to-video, and large language models.</p>
    </article>
    <article class="research-card">
      <span>02</span>
      <h3>Autonomous-Driving Safety</h3>
      <p>Safety-critical scenario generation and robust evaluation for vision-language driving systems.</p>
    </article>
    <article class="research-card">
      <span>03</span>
      <h3>Multi-Agent Reinforcement Learning</h3>
      <p>Robustness, resilience, and comprehensive evaluation of cooperative multi-agent policies.</p>
    </article>
    <article class="research-card">
      <span>04</span>
      <h3>Optimal Control</h3>
      <p>Hierarchical decision-making, Stackelberg games, and reinforcement-learning-based control under uncertainty.</p>
    </article>
  </div>
</section>

<section class="home-section">
  <div class="section-heading section-heading--split">
    <div>
      <p class="eyebrow">Selected work</p>
      <h2>Recent publications</h2>
    </div>
    <a class="text-link" href="/publications/">All publications <span aria-hidden="true">→</span></a>
  </div>
  <div class="publication-list">
    {% assign featured_publications = site.data.publications | where: "featured", true %}
    {% for publication in featured_publications %}
      {% include publication-card.html publication=publication %}
    {% endfor %}
  </div>
</section>

<section class="home-section">
  <div class="section-heading">
    <p class="eyebrow">Updates</p>
    <h2>Recent news</h2>
  </div>
  <ol class="news-list">
    <li><time datetime="2026-07">Jul 2026</time><p><strong>SafeGen</strong> was released, studying goal-conditioned safety-critical video generation for VLM-based autonomous driving.</p></li>
    <li><time datetime="2026">2026</time><p><strong>CogMorph</strong> was published in <em>IEEE Transactions on Dependable and Secure Computing</em>.</p></li>
    <li><time datetime="2026">2026</time><p><strong>ScenGE</strong> was accepted by AAAI 2026.</p></li>
    <li><time datetime="2025">2025</time><p>Our work on robustness and resilience in cooperative MARL appeared at <strong>NeurIPS 2025</strong>.</p></li>
  </ol>
</section>
