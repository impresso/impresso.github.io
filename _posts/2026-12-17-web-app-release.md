---
title: 'Impresso Web App: radio, semantic search, new image filters and content sharing arrive'
lang: en
status: draft
published: true
category: news
seealso:
  - /project/objectives/
  - /consortium/partners/
  - /consortium/team/
figure:
  - src: posts/semantic.png
    caption: Semantic search in the Impresso Web App
  - src: posts/radio.png
    caption: Radio broadcasts with an audio player and synchronised transcripts
  - src: posts/sources.png
    caption: Timeline view of the Impresso corpus
  - src: posts/images.png
    caption: New image search and filtering options
  - src: posts/sharing.png
    caption: Sharing public-domain content from the Impresso Web App
---

With our winter release, the [Impresso corpus](https://impresso-project.ch/news/2026/12/18/impresso-corpus-release.html) has grown to 753 newspaper and radio titles from 12 partners, enriched with [new semantic layers](https://impresso-project.ch/news/2026/12/21/wrapping-up-2026.html#new-processing-and-enrichments) such as document and image embeddings and an image taxonomy.

Bringing this material to users has led us to redesign several parts of the Impresso Web App, which now brings radio and newspapers together in a single search environment. You can explore our collections by keyword, by meaning, or with the help of [Barista, our new AI assistant](https://impresso-project.ch/news/2026/12/17/barista.html), explore the corpus on a timeline, filter images by what they show and what they were made for, and share public-domain content.

<!-- more -->

## What’s new at a glance

- **Radio and newspapers in one search space**, with keyword and semantic search, across media and languages
- **Audio player and synchronised transcripts** for radio broadcasts
- **A redesigned corpus overview to explore** newspaper and radio collections on a timeline
- **Sharing public-domain content**
- **Many bug fixes** and smaller improvements

## Searching by meaning, for texts and images

{% assign figure=page.figure[0] %}
{% include figure.html %}

One of the core objectives of Impresso is the joint exploration of radio and newspaper collections across languages and time. Semantic search is a major step in this direction. At the top of the search page, you can now choose between three modes: **Keywords**, **Semantic** and **Prompt**, which opens [Barista](https://impresso-project.ch/news/2026/12/17/barista.html).

In semantic mode, you search by meaning rather than by exact wording. You can enter a phrase or a fragment of text, or start from a content item and find similar ones with a single click. Results can include related material that does not contain your exact words, and this works across languages and media: a search phrase in French can, for example, bring back radio content in German. Newspaper articles and radio broadcasts appear together in the results, ranked by similarity in semantic mode and by relevance in keyword mode, and all filters remain available in both modes.

Image search follows the same direction. You could already select an image and use it as a query to find visually similar images. Image search now also lets you search image captions by keyword, and semantic search from text to image will soon follow.

The interface for semantic search is still being refined, but it already returns useful results. Try it on the [search page](https://impresso-project.ch/app/search). For the models behind it, read our [post on the new enrichments and embeddings](https://impresso-project.ch/news/2026/12/21/wrapping-up-2026.html#new-processing-and-enrichments).

## Radio broadcasts alongside newspapers

{% assign figure=page.figure[1] %}
{% include figure.html %}

The Web App now handles two media types, newspapers and radio broadcasts, which come in three source media: print, audio and typescripts, the documents used to prepare radio bulletins. Radio collections also include programme schedules. Radio items have no facsimile: instead, an audio player lets you listen to the recording and follow it on its automatically generated transcript.

## A redesigned corpus overview

{% assign figure=page.figure[2] %}
{% include figure.html %}

The new corpus overview offers a timeline view that shows the coverage of our currently 753 newspaper and radio titles, including the newly arrived radio collections provided by the French Institut national de l’audiovisuel (INA), Radio Télévision Suisse (RTS), and Swissinfo.

Each source appears as its own line on a shared timeline, and the visualisation reveals both relative densities and gaps in the coverage. A click on a source opens its bibliographic metadata for further inspection.

The overview responds to the same filters as the search page, which makes it easier to understand what the Impresso corpus covers. This makes the overview a natural starting point for planning research: before running a single search, you can check which sources cover your period, region and language, and how complete they are.

## New filters for images

{% assign figure=page.figure[3] %}
{% include figure.html %}

Image search now comes with a set of additional filters that let you narrow down the 8.6 million images in our corpus by what they show and what they were made for:

- **Technique**: photograph or not.
- **Communication goal**: informative or illustrative, decorative, advertising, or entertainment.
- **Content type**: twenty categories, from portraits and scenes with people to landscapes, objects, caricatures and humoristic drawings, ornaments and illustrated titles, fashion images and games.

Combined with each other, with keyword search in captions and with image similarity search, these filters make it possible to ask questions such as which photographs appeared in advertising during the 1930s, or how often a particular newspaper printed caricatures. The categories were assigned automatically, so individual classifications may be wrong at times. An upcoming post will describe how they were obtained.

## Sharing public-domain content

{% assign figure=page.figure[4] %}
{% include figure.html %}

As more content becomes available in the Web App, we are making it easier to share it. A **Share** button on each content item provides an embeddable frame that you can customise and include in a web page, a blog post or an online publication. For copyright reasons, this feature remains reserved for public-domain content.

<div><div style="max-height:50vh;height:600px;width:400px;max-width:50vw;padding:0;position:relative;border: 2px solid;border-radius: 10px;overflow: hidden;"><iframe src="https://impresso-project.ch/widget/ci/NWGZ-1899-12-23-a-i0021?pageId=NWGZ-1899-12-23-a-p0002&backgroundColor=393939&overlayBackgroundColor=B7F1F811&coordsMargin=50&coords=1560%2C1993%2C660%2C943&hideCitation=true" style="position:absolute;top:0;left:0;width:100%;height:100%;"
            frameborder="0" allow="fullscreen"
            allowfullscreen></iframe></div><div style="padding:20px;"><div class="csl-bib-body">
  <div data-csl-entry-id="NWGZ-1899-12-23-a-i0021" class="csl-entry">Letters and Essays. (1899, December 23). <i>Northern Weekly Gazette</i>, 2. British Library (BL). https://impresso-project.ch/app/content-item/NWGZ-1899-12-23-a-i0021</div>
</div><a href="https://impresso-project.ch/app/content-item/NWGZ-1899-12-23-a-i0021" target="_blank" rel="noopener noreferrer">→ link</a></div></div>

## Designed with our users

This release is the result of intensive co-design work. Many ideas came from colleagues and partners, some of whom built small prototypes with AI-assisted coding tools to test their concepts visually before we implemented them. The [Impresso@BnF Datathon](https://impresso-project.ch/news/2026/12/21/impresso-events-publications-2026.html#new-methods-new-research) in Paris on 28–30 October 2026 added further inspiration, and a fair share of technical challenges.

