---
title: 'Impresso Datalab release: embedding models, new notebooks and updated interface'
lang: en
status: draft
published: true
category: news
---

The Impresso Datalab joins the project's New Year release with new notebooks, embedding models and an updated interface. Explore resources for enriching and manipulating data, searching across text and images, and moving between the Datalab and the Impresso Web App.

<!-- more -->

The [Impresso Datalab](https://impresso-project.ch/datalab/) joins the wider Impresso project's New Year release, by bringing a myriad of new resources to enhance programmatic access to Impresso data and models. These include newly published Jupyter Notebooks covering how to use Impresso embedding models, new pipelines for news agency and named entity recognition, and tips on how to manipulate Impresso data to allow for workflows that move back and forth between the Impresso Datalab and the Impresso Web App. New embedding models are also now available through the Impresso Python library, and can be used to explore Impresso data through vector representations, working for both text and images. The updated interface makes the use experience of the Impresso Datalab more straightforward, as we also introduce the 'tasks' menu, where we compile Impresso resources that were developed or fine-tuned for specific NLP tasks (e.g. named entity linking, language identification, topic modelling, etc.). Below you find more details about the updates.

## New notebooks: enrich, manipulate and explore 

We published nine new Jupyter Notebooks as part of this release. They cover several stages of the research pipeline with Impresso: semantic enrichments, data handling and vector representations. Find more below.  

### Annotate your documents with Impresso Models
1. [Solr normalisation with the impresso-pipelines package](https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/solrnormalization_pipeline_demo.ipynb)

Shows how to run the tokenisation and normalisation steps behind the Impresso search index on your own texts. Language is detected automatically, and seven languages get language-specific processing (de, fr, es, pt, it, en, nl).

2. [LDA topics with the impresso-pipelines package](https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/ldatopics_pipeline_demo.ipynb)

Applies Impresso's MALLET-based LDA topic models to your own documents. Covers how to run the pipeline, the different ways to use it, and how to read the topics it returns.

3. [Media agencies recognition with impresso-pipelines package](https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/mediaagencies_pipeline_demo.ipynb)

Finds mentions of press agencies and radio stations in newspaper text and links the known ones to Wikidata. Covers running the pipeline, finding each mention in the original text, and filtering the results.

4. [Named entity processing with Impresso models](https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/NE-processing_ImpressoHF.ipynb) 

Runs Impresso's Hugging Face models for named entity recognition (persons, places, organisations, products, dates) and entity linking to Wikipedia and Wikidata. These are the same models used to annotate the Impresso corpus.

5. [From a novel to the press: finding Monte-Cristo with Impresso entities](https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/NE-processing_ImpressoAPI.ipynb)

Starts from a chapter of Le Comte de Monte-Cristo, which first appeared as a serial in the Journal des débats. The notebook annotates the chapter with the Impresso NER/NEL service, then uses the resulting Wikidata IDs and semantic search to find newspaper articles about the same people and events.

### Manipulate data and navigate between Web App and Datalab      
6. [Stratified sampling of articles into an Impresso collection](https://github.com/impresso/impresso-datalab-notebooks/blob/main/data-handling/sampling_articles_into_collection.ipynb)

Takes a sample from a large set of search results so that every year and newspaper is still represented, then saves it as a collection to read in the Web App. The worked example is "United Press International".

7. [Uploading Impresso content items into a user collection](https://github.com/impresso/impresso-datalab-notebooks/blob/main/data-handling/create_impresso_collection_from_csv.ipynb)

Takes a local list of Impresso content item IDs and turns it into a new collection in your account. This makes it easy to move between the Datalab and the Web App.
   
### Create vector representations of your data  
8. [Understanding embeddings: representing and searching texts and images with Impresso](https://github.com/impresso/impresso-datalab-notebooks/blob/main/embeddings/explore_introduction-to-embeddings.ipynb)

A hands-on introduction to text embeddings and similarity. It shows how to inspect embedding vectors, then how to search across languages, filter by language, find images, and access the text and image embeddings and their media through the Impresso platform.

9. [Exploring historical images: text-to-image and image-to-image search with Impresso](https://github.com/impresso/impresso-datalab-notebooks/blob/main/embeddings/explore_multimodal-embeddings.ipynb)

Explores historical images using radio as the theme. It searches with keywords and longer descriptions (Open-CLIP vs. SigLIP 2), finds visually similar images with DINOv2, and narrows results by image type, communication goal and date.

> For previously published notebooks, check the Impresso Datalab: https://impresso-project.ch/datalab/.

## Embedding models

Vector representations of Impresso data are now available to be explored via the API. This allows for multilingual and multimodal semantic search across Impresso. Additionally, embedding models used for Impresso are available as a tool through the Impresso Python library. The following code illustrates how to run a search for images using the text 'radio' as input. 

```
kw_radio = 'radio'
kw_embedding = client.tools.embed_text(text=kw_radio, target='multimodal')
results = client.images.find(embedding=kw_embedding, limit=5)
results
```

You can learn how to use Impresso embeddings through our newly published notebooks [Introduction to embeddings with Impresso data](https://github.com/impresso/impresso-datalab-notebooks/blob/main/embeddings/explore_introduction-to-embeddings.ipynb) and [Explore historical images through text-to-image search and visual similarity](https://github.com/impresso/impresso-datalab-notebooks/blob/main/embeddings/explore_multimodal-embeddings.ipynb).

To know more about Impresso embeddings and the models behind them, read our [post on the new enrichments](https://impresso-project.ch/news/2026/12/21/wrapping-up-2026.html#new-processing-and-enrichments).


## Updated interface: compiling resources by 'Tasks'

Impresso resources are diverse: Python library, HuggingFace models, HuggingFace Spaces, Jupyter notebooks, papers, data, etc. To facilitate navigation, we have compiled some of our resources by NLP task. This way, by clicking on `named entity recognition`, for example, you find NER models, HF Space, Python library tool, Jupyter notebooks, and publications covering the topic. Currently aggregated tasks are:

- Advertisement classification
- Embeddings
- Language identification
- Named entity linking (NEL)
- Named entity recognition (NER)
- News agency recognition
- Optical character recognition quality assessment
- Solr normalisation
- Text reuse
- Topic modeling

<img width="1612" height="533" alt="Screenshot 2026-12-16 at 11 32 46" src="https://github.com/user-attachments/assets/c5fe2a5f-1b63-4334-b835-b48b796f9005" />

We have also now included dedicated documentation for the Impresso Datalab, which includes documentation on the Impresso Python library, Impresso pipelines library, Rest API, and Impresso models on HuggingFace. We also made available the resources previously used in our public workshops, so participants can access them afterwards, and others can discover more about how we explore and teach Impresso. 

## Editorial workflow: contribute a notebook to the Impresso Datalab

Impresso notebooks are peer-reviewed and undergo an editorial pipeline before they are published. We have now made the editorial pipeline visible through the Impresso Datalab interface. There, you find the guidelines we use to produce, edit and review notebooks produced by and for Impresso. By making these materials available, we also aim to encourage the wider DH community to contribute a notebook to the Impresso Datalab. If you are interested in contributing, take a look at our [author's guidelines](https://github.com/impresso/impresso-datalab-notebooks/blob/main/documentation/authors-guidelines.md). All our notebooks receive a DOI, are openly published on Zenodo under CC BY license, and credited using the [Contributor Role Taxonomy (CRediT)](https://credit.niso.org/).
