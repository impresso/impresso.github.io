---
title: 'Web App and Datalab'
layout: page
permalink: /the-app/
lang: en
seealso:
  - /project/objectives/
  - /project/design/
---

Impresso develops two types of interfaces to access our data.

## 1. Impresso Web App

The [Impresso Web App](https://impresso-project.ch/app/) is a graphical interface for exploring historical newspapers and radio broadcasts together and for compiling research datasets. You can search by keyword or by meaning, across languages and media, or ask Barista, our experimental AI assistant, to help you turn a research question into a search. Radio recordings can be played alongside their transcripts, and images can be filtered by type and searched by visual similarity. The [corpus overview](https://impresso-project.ch/app/sources) shows on a timeline which sources are available for which period. You can save what you find in collections and continue working with them in the Datalab.

Read more about the [latest Web App updates]({{ '/news/2026/12/17/web-app-release.html' | relative_url }}) and [Barista]({{ '/news/2026/12/17/barista.html' | relative_url }}).

<figure class='respect-margin'>
      <img class='cover' alt='Semantic search in the Impresso Web App, with a radio broadcast and a newspaper article among the results' src='{{ '/assets/images/posts/semantic.png' | relative_url }}'>
      <figcaption class="wrapper">
          <p>Semantic search in the <i>impresso</i> Web App</p>
      </figcaption>
    </figure>

## 2. Impresso Datalab

The [Impresso Datalab](https://impresso-project.ch/datalab/) complements the Web App with programmatic access to the Impresso corpus, its enrichments and our models. You can search and retrieve data with the [Impresso Python library](https://impresso.github.io/impresso-py/) or directly through the [REST API](https://impresso-project.ch/public-api/v1/docs). Example [Jupyter notebooks](https://impresso-project.ch/datalab/notebooks) show how to search the corpus, analyse and visualise your collections, and work with text and image embeddings. With the Impresso pipelines and [models](https://huggingface.co/impresso-project), you can also annotate your own documents, for example with named entities, topics or news agencies, and compare them with the corpus.

Read more about the [latest Datalab updates]({{ '/news/2026/12/16/datalab-release.html' | relative_url }}).

<figure class='respect-margin'>
      <img class='cover' alt='Start page of the Impresso Datalab' src='{{ '/assets/screenshots/datalab.png' | relative_url }}'>
      <figcaption class="wrapper">
          <p><i>impresso</i> Datalab</p>
      </figcaption>
    </figure>
