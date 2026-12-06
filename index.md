---
layout: home
permalink: /
title: ""
---

<div class="home-overview">
  <header class="home-intro">
    {% assign first_name = site.title | split: " " | first %}
    <h1>{{ first_name }} <span>{{ site.title | remove_first: first_name | strip }}</span></h1>
    <h2>About Me</h2>
    <p>Computer science student who started coding in 2020. Interested in computational fabrication, cybersecurity, LLMs, and small electronics.</p>
  </header>

  <section class="home-publications" aria-labelledby="home-publications">
    <h2 id="home-publications">Publications</h2>
    {% assign sorted_publications = site.publications | sort: 'date' | reverse %}
    {% for pub in sorted_publications %}
    <article class="pub-item">
      <h3><a href="{{ pub.url | relative_url }}">{{ pub.title }}</a></h3>
      <p class="pub-meta">
        {{ pub.conference }}{% if pub.author_role %} · {{ pub.author_role }}{% endif %}
        {% if pub.award %}<span class="award-badge">{{ pub.award }}</span>{% endif %}
      </p>
      <p>{{ pub.homepage_description | default: pub.description }}</p>
      {% if pub.image or pub.acm_url %}
      <p class="pub-links">
        {% if pub.image %}<a href="{{ pub.image | relative_url }}">Poster</a>{% endif %}
        {% if pub.acm_url %}<a href="{{ pub.acm_url }}">ACM</a>{% endif %}
      </p>
      {% endif %}
    </article>
    {% endfor %}
  </section>
</div>

<h2 id="featured-projects" class="banner-heading">Featured Projects</h2>

<div id="project-banner" role="region" aria-labelledby="featured-projects" tabindex="0">
  <div class="banner-group">
    {% assign sorted_projects = site.projects | sort: 'date' | reverse %}
    {% for project in sorted_projects %}
    <a href="{{ project.url | relative_url }}" class="project-card">
      {% if project.image %}
      <div class="project-image{% if project.homepage_image_fit == 'contain' %} project-image-contain{% endif %}">
        <img src="{{ project.image | relative_url }}" alt="">
      </div>
      {% endif %}
      <div class="project-info">
        <h3>{{ project.title }}</h3>
        <p>{{ project.homepage_description | default: project.description }}</p>
      </div>
    </a>
    {% endfor %}
  </div>
</div>
<script defer src="{{ '/assets/js/project-banner.js' | relative_url }}"></script>

<p class="all-projects"><a href="{{ '/projects/' | relative_url }}">View all projects</a></p>

<div class="home-history">
  <section class="experience-list" aria-labelledby="home-experience">
    <h2 id="home-experience">Experience</h2>
    <article class="experience-item">
      <span class="exp-date">Starts Jan 2027</span>
      <div>
        <h3>PhD (upcoming)</h3>
        <p class="exp-summary">Researching how to capture technicians’ diagnostic expertise and connect it to 3D representations for practical troubleshooting.</p>
        <details class="exp-details">
          <summary>Details</summary>
          <p>Starting 01/01/2027</p>
          <p>Researching how to make experience-based diagnostic expertise accessible in high-variation industrial settings, where documentation is often incomplete and important knowledge is held by a few experienced technicians.</p>
          <ul class="exp-tasks">
            <li>Developing a knowledge architecture that connects diagnostic hypotheses, evidence, and targeted micro-tests to 3D spatial representations, so geometry, connectivity, and accessibility can inform reasoning</li>
            <li>Investigating ways to capture tacit expert knowledge during real diagnostic demonstrations, using timely prompts to uncover how technicians interpret ambiguous cues and choose their next checks</li>
            <li>Designing interactive guidance that starts from an incomplete problem description, helps narrow down possible causes through discriminating tests, and transfers knowledge across system variants</li>
            <li>Aiming to help technicians make informed decisions faster and reduce industrial downtime</li>
          </ul>
        </details>
      </div>
    </article>

    <article class="experience-item">
      <span class="exp-date">Jul 2026 – Present</span>
      <div>
        <h3>Researcher</h3>
        <p class="exp-company">Digital Future Lab</p>
        <p class="exp-summary">Prototyping applications of LLMs in manufacturing with Flanders Make and helping teach Computational Fabrication at UHasselt.</p>
        <details class="exp-details">
          <summary>Details</summary>
          <p>16/07/2026 - Present</p>
          <p>DFL Lab | Researcher</p>
          <ul class="exp-tasks">
            <li>Developing prototypes for a Flanders Make project exploring applications of large language models in manufacturing</li>
            <li>Helping teach the Computational Fabrication course at UHasselt</li>
          </ul>
        </details>
      </div>
    </article>

    <article class="experience-item">
      <span class="exp-date">Jul – Sep 2025</span>
      <div>
        <h3>Summer internship</h3>
        <p class="exp-company">Digital Future Lab</p>
        <p class="exp-summary">Built interfaces for craft-skills training and contributed to StoryStick++.</p>
        <details class="exp-details">
          <summary>Details</summary>
          <p>14/07/2025 - 12/09/2025</p>
          <p>Digital Future Lab (previously EDM) | Intern</p>
          <ul class="exp-tasks">
            <li>Creating visuals/dashboard UI's to enhance the training process of students learning Craft skills</li>
            <li>Use of LLM's, Unity game engine, and python for machine learning</li>
            <li>Contributed to <a href="{{ '/publications/storystickpp/' | relative_url }}">StoryStick++</a></li>
          </ul>
        </details>
      </div>
    </article>

    <article class="experience-item">
      <span class="exp-date">Jul – Aug 2024</span>
      <div>
        <h3>Summer internship</h3>
        <p class="exp-company">Expertisecentrum Digitale Media</p>
        <p class="exp-summary">Built AR interfaces for reviewing craft performance in 3D, using Magic Leap 2 and Python.</p>
        <details class="exp-details">
          <summary>Details</summary>
          <p>01/07/2024 - 14/08/2024</p>
          <p>Expertisecentrum digitale media (EDM) | Intern</p>
          <ul class="exp-tasks">
            <li>Creating AR interfaces to show student executions of a craft skill in 3d and their performance</li>
            <li>Working with the MagicLeap2, and virtual reality paradigms</li>
            <li>Machine learning in python</li>
            <li>My work was featured at the release of the new Digital Future Lab, and was also covered on <a href="https://www.tvl.be/nieuws/80-onderzoekers-werken-aan-digitale-toekomst-in-digital-future-lab-van-uhasselt-174428" target="_blank">local news</a></li>
          </ul>
        </details>
      </div>
    </article>

    <article class="experience-item">
      <span class="exp-date">Jul 2023 – Dec 2024</span>
      <div>
        <h3>Full stack development</h3>
        <p class="exp-company">BogieLab</p>
        <p class="exp-summary">Built and deployed a lab management system using Rails, React, and Google Cloud.</p>
        <details class="exp-details">
          <summary>Details</summary>
          <p>01/07/2023 - 31/12/2024</p>
          <p>Bogie lab | Student programmer</p>
          <ul class="exp-tasks">
            <li>Development of a management system used at BogieLab, to reduce the breeding of testing animals</li>
            <li>Full stack development using Ruby on Rails and React</li>
            <li>Cloud deployment using Google Cloud</li>
          </ul>
        </details>
      </div>
    </article>
  </section>

  <section class="education-list" aria-labelledby="home-education">
    <h2 id="home-education">Education</h2>
    <article class="education-item">
      <h3>Master of Science in Computer Science</h3>
      <p class="edu-school">Hasselt University · Jul 2026</p>
      <p>Summa Cum Laude</p>
      <p><span class="award-badge">Master Award</span></p>
      <p>Coursework in human-computer interaction, networking and security, AI, and machine learning.</p>
    </article>
    <article class="education-item">
      <h3>Bachelor of Computer Science</h3>
      <p class="edu-school">Hasselt University · Sep 2024</p>
      <p>Cum Laude</p>
    </article>
  </section>
</div>
