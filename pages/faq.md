---
title: 'FAQ'
permalink: /faq/
lang: en
---

<div class="page faq">

  <div class="wrapper">
    <h1 class="page-title">{{site.data.faqpage.en.title}}</h1>

    <ul>
    {% assign groups = site.faq | sort: "order" %}
    {% for doc in groups %}
      <li><a href="{{doc.url | relative_url}}">{{doc.title}}</a></li>
    {% endfor %}
    </ul>
  </div>
</div>
