---
title: 'OCR quality assessment in Impresso: estimating text quality without ground truth'
lang: en
status: draft
published: true
category: news
figure:
  - src: posts/ocrqa2026-how-it-works.jpeg
    caption: "OCR quality assessment in a nutshell: the score is the proportion of distinct word forms found in a language-specific reference vocabulary"
  - src: posts/ocrqa2026-exploration-space.jpeg
    caption: "The OCRQA exploration space on Hugging Face: average OCR quality per newspaper and year, here for the collections of the Bibliothèque cantonale et universitaire de Lausanne"
---

How good is the text of a digitised newspaper when no one has checked it? With millions of pages and only a few pages of verified transcriptions, Impresso relies on a ground-truth-free OCR quality score. Our winter release comes with an improved method to compute it, now applied to the whole corpus. Here is how it works, what is new, and how to read the scores.

<!-- more -->

This release expands the Impresso corpus to 753 newspaper and radio titles from 12 partners and renews several semantic enrichments (see our [corpus post]({% post_url 2026-12-18-impresso-corpus-release %}) [and enrichments post: link]). OCR quality assessment is one of the most basic of them, but also one of the most useful: it tells you how far you can trust the text you are working with.

## Why assess OCR quality without ground truth?

The usual way to measure OCR quality is to compare the recognised text with a manually verified transcription, the *ground truth*, and to count the differences: the character error rate (CER) or the word error rate (WER). These measures are precise, but ground truth is expensive to produce and rarely representative of a whole collection. For millions of pages digitised over decades, by different institutions, with different engines and at very uneven quality, we need another way to know where the text is reliable and which documents are problematic.

Without ground truth, we have to rely on indirect signals: the quality of the scanned image, the confidence scores of the OCR engine, the plausibility of the text itself, or the perplexity of a language model. Each signal is useful, but limited. In Impresso, we use the plausibility of the text: it is simple, fast, works on any text, and does not depend on information that providers may or may not deliver with their OCR. It is not a substitute for ground truth, but a scalable warning system.

## The idea: how many word forms do we recognise?

The idea behind our OCR quality assessment (OCRQA) is simple: a text appears more reliable when many of its distinct word forms occur in a suitable reference vocabulary for its language. Computing the score takes three steps.

1. **Normalise.** The OCR text is simplified and split into comparable word forms: case is unified, punctuation and non-alphabetic characters are handled, and digits are normalised (*1858* becomes *0000*). We then keep the distinct word forms (types) rather than all occurrences, so that frequent function words do not dominate the count and rarer content words weigh more.
2. **Look up.** Each distinct word form is checked against a large, language-specific reference vocabulary. It is either *known*, a plausible word, or *unknown*, a possible OCR error.
3. **Compute the score.** The score is the proportion of known word forms among all those checked, between 0 and 1. A score close to 1 means that most word forms are plausible; a low score means many warning signals.

{% assign figure=page.figure[0] %}
{% include figure.html %}

An unknown word form does not automatically mean an OCR error: it can also be a proper name, a historical spelling, a foreign word or a gap in the vocabulary. The score therefore measures lexical plausibility, not character or word accuracy, and unknown words are candidates for inspection rather than automatic verdicts.

## Building the reference vocabulary

The quality of the score depends on the reference vocabulary. Modern dictionaries miss historical forms, historical dictionaries are incomplete, and very large word lists also contain noise. We therefore build one vocabulary per language, for French, German and Luxembourgish, by combining frequency data from Wikipedia with curated word lists.

**Frequency evidence from Wikipedia.** Wikipedia provides word frequencies at a very large scale, but it is not a perfect dictionary: a word seen often is probably real, while a word seen once may be a typo, a fragment or a rare name. The amount of evidence needed to accept a word should also depend on its length. Short strings are common and ambiguous, and many OCR errors are only one or two characters long; a long string that occurs repeatedly, on the other hand, is unlikely to be random noise. The new version of our vocabularies therefore uses an *adaptive threshold*: the minimum frequency required for a word decreases with its length. With the settings used for French and German, a word of two characters must occur at least 625 times in Wikipedia to be accepted, a word of five characters 100 times, and a word of ten characters 25 times. The previous version used a single threshold for all words longer than one character. Thresholds are calibrated per language: Luxembourgish, whose Wikipedia is much smaller, uses gentler ones.

**Curated lists.** Frequency data are then adjusted with lists curated by hand. *Real-word lists* add valid words that Wikipedia misses or attests too rarely, such as historical spellings, domain-specific words or rare forms. *Non-word lists* exclude tokens that should never count as known, even when they are frequent: common OCR artefacts and systematic recognition errors, including those that happen to look like real words. The lists are improved through a regular triage: after running OCRQA on the corpus, we inspect the most frequent unknown words, add valid ones to the real-word lists and invalid ones to the non-word lists, and rebuild the vocabulary.

The result is neither a pure dictionary nor a pure statistical model, but a controlled vocabulary: Wikipedia brings scale, frequency thresholds bring statistical discipline, real-word lists bring coverage, and non-word lists bring precision for OCR noise.

## Fast at scale: Bloom filters

Checking billions of word forms against several large vocabularies requires a compact and fast structure. We store each vocabulary in a *Bloom filter*, a data structure that answers a single question: "have I probably seen this word before?" A Bloom filter does not store the words themselves, which makes it very small and fast to query. It never misses a word that was added to it, but may occasionally accept a word by accident, at a rate that can be set in advance and that we keep very low. For OCR quality assessment, this trade-off is acceptable: a rare noisy token may pass as known, but a valid word that we inserted is never rejected.

Each filter is versioned and published together with a description of how it was built: the input files, the normalisation version and all thresholds. This makes the scores reproducible and auditable: we can always tell which rules produced a given filter, and therefore a given score.

## Exploring OCR quality

Every content item in the Impresso corpus comes with its OCR quality score, which you can use in the Web App and the Datalab to judge the reliability of a source or to select texts of sufficient quality. Two applications on Hugging Face let you explore the scores further:

- The [OCRQA demo](https://huggingface.co/spaces/impresso-project/ocrqa-demo) computes the score for any text you paste, and shows which word forms were recognised and which were not. We use it a lot ourselves for diagnosis.
- The [OCRQA exploration space](https://huggingface.co/spaces/impresso-project/ocrqa-exploration) shows the average score per newspaper and year, for each data provider.

{% assign figure=page.figure[1] %}
{% include figure.html %}

At the level of a collection, the scores reveal that OCR quality varies by newspaper, year, provider, layout, typeface and material. Each newspaper has its own quality profile, yearly curves show breaks and outliers, and different providers and OCR pipelines leave visible traces. Low scores are a good starting point for inspecting the sources themselves. Our [corpus post]({% post_url 2026-12-18-impresso-corpus-release %}) shows the scores per data provider for the current release.

## Reading the scores critically

- **Plausibility, not accuracy.** The score measures how many word forms are plausible, not how many characters are correct. It correlates with OCR quality, but is not a CER or WER.
- **Language matters.** The score is computed against the vocabulary of the text's language. A wrong language identification, or a text mixing several languages, can distort it.
- **Short texts are fragile.** On short texts, a few unknown names or historical spellings are enough to lower the score.
- **Compare at scale.** The score is most informative when comparing many documents, for example newspapers, periods or collections, and for detecting outliers.

## What comes next

We are extending quality assessment to the automatic transcripts of radio broadcasts (ASR), where errors take other forms than in OCR. We are also preparing the re-OCR of selected collections, for which the scores help identify where it is most needed. Finally, OCR quality assessment is closely related to OCR post-correction, the subject of our recent evaluation campaign [HIPE-OCRepair 2026]({% post_url 2026-12-18-hipe-ocrepair-2026 %}), which tested whether large language models can repair OCR errors without altering the source.

## Resources

- [OCRQA demo](https://huggingface.co/spaces/impresso-project/ocrqa-demo) and [OCRQA exploration space](https://huggingface.co/spaces/impresso-project/ocrqa-exploration) on Hugging Face
- Bloom filters: [impresso-project/OCR-quality-assessment-unigram](https://huggingface.co/impresso-project/OCR-quality-assessment-unigram) on Hugging Face
- Building the vocabularies: [ocrqa-bloomfilter-generation-cookbook](https://github.com/impresso/ocrqa-bloomfilter-generation-cookbook), with detailed documentation
- Applying OCRQA to your own texts: the OCR QA pipeline of the [impresso-pipelines](https://github.com/impresso/impresso-pipelines) package, also presented in the Tasks menu of the [Impresso Datalab](https://impresso-project.ch/datalab/)

## Related posts

- [A new scale for the Impresso corpus: 753 newspaper and radio titles from 12 partners]({% post_url 2026-12-18-impresso-corpus-release %})
- [Topic modelling in Impresso: from millions of articles to readable topics]({% post_url 2026-12-18-topic-modelling %})
- [HIPE-OCRepair 2026: can LLMs repair OCR in historical documents without hallucinating?]({% post_url 2026-12-18-hipe-ocrepair-2026 %})
