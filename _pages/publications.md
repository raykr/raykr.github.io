---
layout: single
title: "Publications"
permalink: /publications/
author_profile: true
---

<p class="page-lede">
  Selected peer-reviewed papers and preprints spanning trustworthy generative
  AI, autonomous-driving safety, multi-agent reinforcement learning, and
  intelligent control. For the most current citation record, visit
  <a href="{{ site.author.googlescholar }}">Google Scholar</a> or
  <a href="{{ site.author.researchgate }}">ResearchGate</a>.
</p>

<div class="publication-filters" aria-label="Publication topics">
  <span>Generative AI Safety</span>
  <span>Autonomous Driving</span>
  <span>Multi-Agent RL</span>
  <span>Optimal Control</span>
</div>

{% assign publication_year = "" %}
{% for publication in site.data.publications %}
{% capture current_year %}{{ publication.year }}{% endcapture %}
{% if current_year != publication_year %}
{% unless forloop.first %}</div>{% endunless %}
<div class="publication-year">
<h2>{{ publication.year }}</h2>
{% assign publication_year = current_year %}
{% endif %}
{% include publication-card.html publication=publication %}
{% if forloop.last %}</div>{% endif %}
{% endfor %}
