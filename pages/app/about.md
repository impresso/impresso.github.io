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

## 1. Impresso web app

The [Impresso web app](https://impresso-project.ch/app/) offers a graphical user interface for exploration and the compilation of research datasets. It builds on the application developed during the first Impresso project. As part of the second project, the web app is revised to facilitate access to different types of historical media, such as audio recordings, and various types of text, e.g., typescripts, transcribed speech, or radio programming schedules.

<figure class='respect-margin'>
      <img class='cover' src='{{ '/assets/screenshots/web-app.png' | relative_url }}'>
      <figcaption class="wrapper">
          <p> <i>impresso</i> web app</p>
      </figcaption>
    </figure>

## 2. Impresso Datalab

The [Impresso Datalab](https://impresso-project.ch/datalab/) complements the web app with programmatic access to the Impresso corpus, its enrichments and our models. You can search and retrieve data with the [Impresso Python library](https://impresso.github.io/impresso-py/) or directly through the [REST API](https://impresso-project.ch/public-api/v1/docs). Example [Jupyter notebooks](https://impresso-project.ch/datalab/notebooks) show how to search the corpus, analyse and visualise your collections, and work with text and image embeddings. With the Impresso pipelines and [models](https://huggingface.co/impresso-project), you can also annotate your own documents, for example with named entities, topics or news agencies, and compare them with the corpus.

<figure class='respect-margin'>
      <img class='cover' src='{{ '/assets/screenshots/datalab.png' | relative_url }}'>
      <figcaption class="wrapper">
          <p><i>impresso</i> Datalab</p>
      </figcaption>
    </figure>
