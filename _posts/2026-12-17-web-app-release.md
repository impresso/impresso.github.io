---
title: 'Impresso Web App release: searching across historical media'
lang: en
status: draft
published: true
category: news
---

After several months of development, the Impresso Web App brings radio and press into a shared search environment, with new exciting ways to explore historical media across all our partner's archives collections. An [amazing Datathon](https://bnf.hypotheses.org/55749) in Paris last October this year brought further inspiration and perspectives, and a fair share of technical challenges to the mix.

You can now search by **keywords or semantic similarity**, **explore sources over time**, use reworked components for **image search**, **content item viewer** and for **audio content item player**.  This release also includes many, many bug fixes and smaller improvements, and an **experimental AI assistant** for building queries, our Barista (see more in this [dedicated post](/news/2026/12/25/barista-is-coming-to-town)).

This release is also the result of intense co-design work : plenty of ideas and concrete hands-on implementation came from our colleagues and friends, who managed to build small prototypes through vibe coding and test visually their concepts with the help of AI-powered tools. 

<!-- more -->

## Radio and press in the same search space: keyword + semantic side by side
One of the most awaited features is the ability to search not only across radio and press, but also across languages and media types. We recently added semantic indexing to our Solr, which opened up a whole new world of possibilities. We can search by concept, using a fragment of text, or even using a content item to find similar content items, just one click away.
The UI still needs some work, but it already provides nice results! Try it out directly on the [search page](https://impresso-project.ch/app/search).

## Meet Barista
Presented at the [AI & Culture meeting](https://mcult.gouvernement.lu/fr/actualites/mes-actualites/2025/octobre/invitation-assises-thematiques-ia.html) organised by the Ministry of Culture in November 2025, Barista is an AI assistant that helps you build better search filters and queries.

- Limits the conversation to specific use cases
- Transforms a human prompt into structured query parameters following the expected output format
- Provides support using the FAQ, Impresso blog posts and published papers
- Connects with the right tool, notably Impresso Public API endpoints (for topics, named entities, embeddings, etc.) and the Impresso Python library

Read more in a dedicated post: [Meet Barista: An AI Research Assistant in the Impresso Web App](/news/2026/12/17/barista).


## Share it if it's public domain
As more and more content is made available in the Impresso Web App, we are also working on ways to make it easier to share content items in the public domain:

<div><div style="max-height:50vh;height:600px;width:400px;max-width:50vw;padding:0;position:relative;border: 2px solid;border-radius: 10px;overflow: hidden;"><iframe src="https://impresso-project.ch/widget/ci/NWGZ-1899-12-23-a-i0021?pageId=NWGZ-1899-12-23-a-p0002&backgroundColor=393939&overlayBackgroundColor=B7F1F811&coordsMargin=50&coords=1560%2C1993%2C660%2C943&hideCitation=true" style="position:absolute;top:0;left:0;width:100%;height:100%;"
            frameborder="0" allow="fullscreen"
            allowfullscreen></iframe></div><div style="padding:20px;"><div class="csl-bib-body">
  <div data-csl-entry-id="NWGZ-1899-12-23-a-i0021" class="csl-entry">Letters and Essays. (1899, December 23). <i>Northern Weekly Gazette</i>, 2. British Library (BL). https://impresso-project.ch/app/content-item/NWGZ-1899-12-23-a-i0021</div>
</div><a href="https://impresso-project.ch/app/content-item/NWGZ-1899-12-23-a-i0021" target="_blank" rel="noopener noreferrer">→ link</a></div></div>