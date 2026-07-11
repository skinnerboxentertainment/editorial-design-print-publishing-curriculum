---
layout: home
title: Editorial Design & Print Publishing — Learn Editorial Design
description: A complete self-study curriculum for editorial design, typography, grid systems, InDesign, color management, and print production. Start learning immediately.
---

<div class="hero">
  <h1>Editorial Design &amp; Print Publishing</h1>
  <p class="subtitle">A complete self-study curriculum. Learn typography, grids, InDesign, color management, and print production — from foundations to press-ready files.</p>
  <a href="{{ site.baseurl }}/materials/stage-1-visual-foundations/lesson-1-1-understanding-typography" class="hero-cta">
    Start Learning Now &rarr;
  </a>
  <div class="hero-stats">
    <div class="hero-stat">
      <div class="num">5</div>
      <div class="label">Learning Stages</div>
    </div>
    <div class="hero-stat">
      <div class="num">22</div>
      <div class="label">Scripted Lessons</div>
    </div>
    <div class="hero-stat">
      <div class="num">212</div>
      <div class="label">Curated Resources</div>
    </div>
    <div class="hero-stat">
      <div class="num">5</div>
      <div class="label">Practice Projects</div>
    </div>
  </div>
</div>

<div class="content-wrap">

## The Learning Path

Pick your entry point and start immediately. Each stage builds on the last.

<div class="path-grid">
{% for stage in site.data.learning_path %}
  <a href="{{ site.baseurl }}{{ stage.lessons[0].path }}" class="path-card" data-stage="{{ stage.stage }}">
    <div class="stage-icon" style="background: {{ stage.color }}">{{ stage.icon }}</div>
    <h3>{{ stage.title }}</h3>
    <div class="stage-subtitle">{{ stage.subtitle }}</div>
    <div class="lesson-count"><strong>{{ stage.lessons | size }}</strong> sessions</div>
  </a>
{% endfor %}
</div>

## Choose Your Path

Not a beginner? Jump to your level.

<div class="path-selector">
<table>
  <tr>
    <th>Path</th>
    <th>Stages</th>
    <th>Prerequisites</th>
    <th></th>
  </tr>
  <tr>
    <td>Complete Beginner</td>
    <td>1 &rarr; 2 &rarr; 3 &rarr; 4 &rarr; 5</td>
    <td>None</td>
    <td><a href="{{ site.baseurl }}/materials/stage-1-visual-foundations/lesson-1-1-understanding-typography" class="start-link">Start Lesson 1.1 &rarr;</a></td>
  </tr>
  <tr>
    <td>Some InDesign Experience</td>
    <td>2 &rarr; 3 &rarr; 4 &rarr; 5</td>
    <td>Basic typography knowledge</td>
    <td><a href="{{ site.baseurl }}/materials/stage-2-indesign-mechanics/lesson-2-1-document-setup" class="start-link">Start Lesson 2.1 &rarr;</a></td>
  </tr>
  <tr>
    <td>Working Designer</td>
    <td>3 &rarr; 4 &rarr; 5</td>
    <td>Comfortable with InDesign basics</td>
    <td><a href="{{ site.baseurl }}/materials/stage-3-long-form-systems/lesson-3-1-book-files" class="start-link">Start Lesson 3.1 &rarr;</a></td>
  </tr>
  <tr>
    <td>Prepress / Production</td>
    <td>4 &rarr; 5</td>
    <td>Long-document experience</td>
    <td><a href="{{ site.baseurl }}/materials/stage-4-print-production/lesson-4-1-bleed-trim-setup" class="start-link">Start Lesson 4.1 &rarr;</a></td>
  </tr>
  <tr>
    <td>Experienced Practitioner</td>
    <td>5</td>
    <td>Production-ready skills</td>
    <td><a href="{{ site.baseurl }}/materials/stage-5-professional-refinement/lesson-5-1-classical-typography" class="start-link">Start Lesson 5.1 &rarr;</a></td>
  </tr>
</table>
</div>

## All Lessons

{% for stage in site.data.learning_path %}
<h3 class="stage-heading" style="margin:24px 0 8px;font-size:16px;color:{{ stage.color }};">{{ stage.icon }} {{ stage.title }} <span style="font-weight:400;color:var(--gray);font-size:13px;">— {{ stage.subtitle }}</span></h3>
<ul class="lesson-list">
{% for lesson in stage.lessons %}
<li>
  <span class="lesson-num {% if lesson.number contains 'E' %}exercise{% else %}regular{% endif %}">{{ lesson.number }}</span>
  <span class="lesson-title">
    <a href="{{ site.baseurl }}{{ lesson.path }}">{{ lesson.title }}</a>
    {% if lesson.number contains 'E' %}<span class="badge badge-exercise">exercise</span>{% endif %}
  </span>
  <span class="lesson-duration">{{ lesson.duration }}</span>
</li>
{% endfor %}
</ul>
{% endfor %}

## Critical Rule

<blockquote>Generic guidance is useful for learning, but <strong>the specifications supplied by the actual printer, publisher, or print-on-demand platform always take precedence</strong>. Bleed, safety margins, spine calculations, color profiles, PDF standards, crop marks, and binding requirements vary by provider and product.</blockquote>

## Quick Links

| Resource | What You'll Find |
|---|---|
| [📚 Curriculum Overview](curriculum/) | Stage objectives, reading lists, learning paths |
| [📚 Bibliography](bibliography/) | 200+ annotated resources by subject |
| [✅ Production Checklists](checklists/) | Document setup, typography, images, preflight |
| [🎯 Projects & Exercises](projects/) | 5 progressive projects with evaluation criteria |
| [🔧 Production Guides](production-guides/) | PDF/X, color management, printer handoff |
| [📖 Glossary](glossary/) | Editorial and print production terminology |
| [📄 Source Data](data/) | Machine-readable JSON (instructional blueprint) |

</div>
