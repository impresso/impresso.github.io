---
title: 'A new scale for the Impresso corpus: 753 newspaper and radio titles from 12 partners'
lang: en
status: draft
published: true
category: news
figure:
  - src: posts/corpus2026-size-per-provider.jpeg
    caption: Size of the Impresso corpus per data provider (issues, content items, images and tokens; log scale)
  - src: posts/corpus2026-coverage-over-time.jpeg
    caption: Coverage of the Impresso corpus over time, per data provider
  - src: posts/corpus2026-languages.jpeg
    caption: Languages of the content items per data provider (top 5 languages, in percentage)
  - src: posts/corpus2026-olr-per-provider.jpeg
    caption: Article segmentation (optical layout recognition) per data provider, in number of content items
  - src: posts/corpus2026-ocrqa-per-provider.jpeg
    caption: OCR quality score per data provider
  - src: posts/corpus2026-access-per-plan.jpeg
    caption: Content items per minimum user plan required to explore them in the Web App, per data provider
---

With its winter release, the Impresso corpus has grown from 134 to 753 newspaper and radio titles and more than doubled in size. New collections from France, the United Kingdom and Switzerland make it a truly transnational and transmedia corpus. Here is what it now contains, how it is documented, what to keep in mind when working with it, and what comes next.

<!-- more -->

## Why corpus building matters

Corpus building rarely makes headlines, yet everything in Impresso starts with it. Semantic enrichments, search, interfaces and research all depend on it. Gathering and preparing data from many institutions, each with its own formats, metadata and conditions of use, is a long and demanding process: agreements must be negotiated, data transferred, converted to a common format, checked and processed, and each new collection brings its own surprises.

Bringing such diverse material together also requires a common way to represent it: newspapers and radio, pages and recordings, articles and broadcasts, each with their own structure and metadata. In an [earlier post]({% post_url 2026-05-21-representing-heterogeneous-historical-media-a-scale %}), we presented the framework we developed for this purpose, described in our paper [Toward Interoperable and Scalable Representations of Complex Heterogeneous Digitized Historical Media](https://aclanthology.org/2026.pressmint-1.12/) (Conti, Clematide and Ehrmann, 2026). It is guided by five principles: breaking media, digitisation and language silos; staying faithful to the source, so that every text can be traced back to its page or recording; serving both machine learning and search; accommodating a growing corpus; and returning enriched data to the institutions that hold the collections. This release is the largest test of that framework so far. We still have some way to go, but we are very happy to present an Impresso corpus that now brings together newspapers and radio from several countries and languages.

## What is new in this release

This release adds 619 titles to the corpus. The British Library (BL), the Institut national de l'audiovisuel (INA), Radio Télévision Suisse (RTS) and Swissinfo join the corpus for the first time, while the National Library of France (BnF), the Bibliothèque cantonale et universitaire de Lausanne (BCUL) and the National Library of Luxembourg (BnL) contribute many additional titles.  


| Partner | New titles | Total titles |
| --- | ---: | ---: |
| British Library (BL) | 299 | 299 |
| National Library of France (BnF) | 99 | 110 |
| National Library of Luxembourg (BnL) | 92 | 118 |
| Radio Télévision Suisse (RTS) | 45 | 45 |
| Institut national de l'audiovisuel (INA) | 44 | 44 |
| Bibliothèque cantonale et universitaire de Lausanne (BCUL) | 35 | 78 |
| Swissinfo | 5 | 5 |


Altogether, the corpus now brings together collections from 12 partners: 659 newspaper titles and 94 radio titles. Compared with the previous release (2025-05), it has grown as follows:

| | Previous release | This release |
| --- | ---: | ---: |
| Titles | 134 | 753 |
| Issues | 780,186 | 1,505,882 |
| Pages | 7,483,588 | 11,339,160 |
| Content items | 52,358,158 | 89,572,443 |
| Images | 4,002,089 | 8,619,651 |
| Tokens | 15.7 billion | 35.6 billion |


The corpus also includes 72,843 radio recordings. The three largest collections, from the BnF, the British Library and the Swiss National Library (SNL), together hold about 80% of all tokens.


{% assign figure=page.figure[0] %}
{% include figure.html %}


## A transnational and transmedia corpus

**Countries and languages.** The corpus now covers press and radio from France, the United Kingdom, Switzerland and Luxembourg. French is by far the most represented language, with about 67.1 million content items, followed by English (12.5 million) and German (10.5 million). Luxembourgish (about 92,000 content items, almost entirely in the BnL collections) and Italian (about 30,000) are also present, alongside small amounts of Latin, Spanish and other languages. Most collections are monolingual, but several Swiss and Luxembourgish ones, such as those of the BnL, the SNL, the Swiss Economic Archives, the Swiss Federal Gazette and Swissinfo, mix two or more languages.

{% assign figure=page.figure[2] %}
{% include figure.html %}

**Time.** Content items range from 1732 to 2022, with the densest coverage between about 1860 and 1940. Coverage drops after 1945, when the BnF collections end, and corpus-wide trends partly reflect which collections are present in a given year.

{% assign figure=page.figure[1] %}
{% include figure.html %}

**Media.** With INA, RTS and Swissinfo, radio is now part of the corpus. Radio collections come in different forms: audio recordings with automatic transcripts for INA and RTS, and typescripts of radio bulletins for Swissinfo. Radio programme schedules will follow. Each form raises its own questions for processing and representation.

## A documented release

Each Impresso data release comes with a [release card](https://github.com/impresso/impresso-data-release/releases/tag/2026-10) and a set of manifests. The release card gives an overview of the corpus and its enrichments, with the models used and their statistics. The manifests document every stage of the processing pipeline, from data preparation to semantic enrichment and ingestion into the interfaces: the code and configuration of each processing job, the models, and statistics on the output down to the level of each title and year. Together, they make it possible to know exactly which data are available in the Web App and the Datalab at a given time, to trace how they were produced, and to cite a specific release.

All collections go through the same processing pipelines and receive the same semantic enrichments, which we present in a [separate post](https://impresso-project.ch/news/2026/12/21/wrapping-up-2026.html#new-processing-and-enrichments). In figures, this release includes 36.2 million named entities with 2 billion mentions in the text, 23 million text reuse passages, 8.6 million classified images, and embeddings for all images and articles.

## Know your corpus

A corpus of this size and diversity is uneven, and it is worth knowing where.

**Article segmentation.** Most content is segmented into articles, but some collections are not, including BCUL, the Swiss Federal Gazette, INA, NZZ, RTS, the Swiss Economic Archives, Swissinfo and part of the BnF collections. For these, content items correspond to pages or broadcasts rather than articles.

{% assign figure=page.figure[3] %}
{% include figure.html %}

**OCR quality.** Most collections have a median OCR quality score between 0.85 and 0.92. NZZ (about 0.67) and BnL (about 0.77) are lower, and a few Swiss National Library and BCUL titles fall to 0.3–0.5 in some years. Consider filtering by OCR quality score when your analysis depends on the text.

{% assign figure=page.figure[4] %}
{% include figure.html %}

**Access.** Access to content depends on your user plan, as described in our Terms of Use. About a quarter of the corpus is open to all users, including most of the British Library collections and part of the BnF ones. The Basic plan covers nearly half of the corpus, mostly from the Swiss National Library, while the content reserved for the Academic plan comes almost entirely from the BnF. The [release card](https://github.com/impresso/impresso-data-release/releases/tag/2026-10) provides further statistics for each of these points.

{% assign figure=page.figure[5] %}
{% include figure.html %}


## What comes next

Our efforts continue! Collections from the Royal Library of Belgium (KBR) and the Hamburg State and University Library (SUB Hamburg) are already well advanced in our processing pipelines and will join the Impresso corpus very soon. They will be followed by newspaper titles from the Berlin State Library (SBB), the National Library of the Netherlands (KB) and the Austrian National Library (ÖNB), radio schedules from Deutschlandradio (DLR), and additional titles from partners already in the corpus.

## Thank you

We warmly thank all our partners for their trust and support: the British Library, the National Library of France, the National Library of Luxembourg, the Swiss National Library, the Institut national de l'audiovisuel, Radio Télévision Suisse, Swissinfo, the Bibliothèque cantonale et universitaire de Lausanne, the Swiss Federal Archives, the Swiss Economic Archives, Le Temps and the Neue Zürcher Zeitung.

## Resources

- [Explore the Impresso corpus in the Web App](https://impresso-project.ch/app/sources?sq=)
- [Data release card and manifests](https://github.com/impresso/impresso-data-release/releases/tag/2026-10)
- [Representing heterogeneous historical media at scale]({% post_url 2026-05-21-representing-heterogeneous-historical-media-a-scale %}), our earlier post on the corpus framework
- Pauline Conti, Simon Clematide and Maud Ehrmann. 2026. [Toward Interoperable and Scalable Representations of Complex Heterogeneous Digitized Historical Media](https://aclanthology.org/2026.pressmint-1.12/). In *Proceedings of the First Workshop on Creating Interoperable Corpora of Historical Newspapers*, pages 72–81, Palma de Mallorca, Spain. Association for Computational Linguistics.
