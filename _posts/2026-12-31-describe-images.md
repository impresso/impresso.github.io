---
title: 'Describe it to find it: searching historical images with words'
lang: en
status: draft
published: false
category: news
figure:
  - src: posts/image-description-bicycle.png
    caption: "A description in French, “une femme à bicyclette”, finds images in the English Northern Weekly Gazette"
  - src: posts/image-description-ship.png
    caption: "The first results for “a ship on a stormy sea” in the Northern Weekly Gazette"
---

How do you find a picture that nobody has described? In the Impresso Web App, you can now search for images in historical newspapers by saying what they should show: a woman with a bicycle, a crowd in front of a train station, an airship in the sky. Your description is compared with the images themselves, not with the words printed next to them.

<!-- more -->

## Beyond captions

Until now, there were two ways to find images in the Web App. You could search for words in their captions, or start from one image and look for others that resemble it. Both remain useful, but both have a gap. Many newspaper images were printed without a caption, and a caption often names a person or a place without saying what can be seen. Similarity search, in turn, needs a first image to start from.

The new search closes this gap. You start from an idea of the picture, in your own words.

## A woman with a bicycle

{% assign figure=page.figure[0] %}
{% include figure.html %}

Suppose you are interested in how women cyclists were portrayed around 1900. We described such an image in French, *une femme à bicyclette*, and limited the search to the *Northern Weekly Gazette*, a British newspaper. The first result is a drawing of a woman standing behind her bicycle, [published on 7 October 1899](https://impresso-project.ch/app/search/images/NWGZ-1899-10-07-a-i0098).

The caption printed below it reads "Miss Alice Hawcroft. (From a photograph.)". It does not mention a bicycle, so a caption search for one would not have found the drawing. The text around it, "A Fair Cyclist's Heart", has the look of a newspaper report: a young woman from Yorkshire had to give up cycling because of pains around the heart, and can now ride twenty miles again. In fact, it advertises "Dr. Williams' pink pills for pale people". A search for a picture has led to a source on women's cycling, health and advertising.

The description was in French and the newspaper is in English, but this makes no difference: the description is matched with the picture, not with the text on the page. The next two results in the figure are less convincing. They are cropped drawings that show only parts of a figure and a wheel or frame at best.

## How to use it

1. Open [Search Images](https://impresso-project.ch/app/search/images) and log in. Searching by description requires an Impresso account.
2. Switch the search box from **Keywords** to **Semantic**.
3. Describe what the image should show and start the search.

The Web App then shows the 100 images that best match your description, the closest first. You can combine the description with the filters on the left, such as the publication date, the newspaper, or the technique and type of the image. The description is part of the page address, so you can bookmark a search or send it to a colleague, who also needs to log in to see the results.

From any result, **Retrieve similar images** takes you further. A description gets you to a first good picture, and that picture leads you to others like it.

{% assign figure=page.figure[1] %}
{% include figure.html %}

## How it works

Behind this search are models that were trained on images together with texts describing them. They turn both into *embeddings*: long lists of numbers that work like coordinates. An image of a ship and the words "a ship on a stormy sea" end up close to each other, while a portrait lies further away. We computed embeddings for the images in the Impresso corpus in advance. When you enter a description, it is converted in the same way, and the search returns the images closest to it.

You can choose between two models under **Compare using**:

- **SigLIP 2** is the default. In our small tests with descriptions in English, French and German, it found better images for the French and German ones.
- **OpenCLIP** also reacts to words that are *visible in* the image. For *eine Menschenmenge vor einem Bahnhof* (a crowd in front of a train station), it returned a cartoon containing the word "Bahnhof", while SigLIP 2 returned crowds. This can be a drawback, or exactly what you need when looking for advertisements and illustrated headings.

If the first results disappoint, try the other model.

## What to keep in mind

- **There are always results.** The search ranks images by similarity; it does not decide whether an image fits. If the corpus contains nothing suitable, you still see the closest images, which may be quite far from what you asked for.
- **One hundred images are not all images.** The number says nothing about how often a motif occurs. Use this search to discover sources, not to count them.
- **Describe what can be seen.** "Two men shaking hands in front of a car" works better than "diplomatic success". For names of people and places, the caption search is usually the better choice.
- **The models have their own view of the world.** They learned from large collections of images and texts that differ from historical newspapers. Drawings, poor prints and objects that have since disappeared may be misread, and stereotypes in the training data can influence the ranking. Vary your description, and check what an image shows in its original context, on the newspaper page.

## For your own analyses: the Datalab

The same search is available in Python, with the Impresso library:

```python
from impresso import connect

client = connect()

embedding = client.tools.embed_text(
    text="une femme à bicyclette",
    target="multimodal",
    model="siglip2-768",
)
client.images.find(embedding=embedding, limit=5)
```

The notebook [Exploring historical images: text-to-image and image-to-image search with Impresso](https://github.com/impresso/impresso-datalab-notebooks/blob/main/embeddings/explore_multimodal-embeddings.ipynb) compares the two models, combines descriptions with filters, and shows how to search with an image of your own.

## Try it

Start with [our search for women with bicycles](https://impresso-project.ch/app/search/images?description=une+femme+%C3%A0+bicyclette&sq=CggYCSoETldHWg%3D%3D), remove the newspaper filter, and see what the rest of the corpus has to offer. If you find something surprising, or if a description that should work does not, tell us through **Send feedback** in the Web App.

## Related posts

- [Impresso Web App: radio, semantic search, new image filters and content sharing arrive]({% post_url 2026-12-17-web-app-release %})
- [Impresso Datalab release: embedding models, new notebooks and updated interface]({% post_url 2026-12-16-datalab-release %})
