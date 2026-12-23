---
title: 'HIPE Shared Task'
permalink: /hipe/
---

Initiated during the first Impresso project, HIPE (Identifying Historical People, Places and other Entities) is a series of evaluation campaigns, or shared tasks, on multilingual historical documents. The first two editions, in 2020 and 2022, addressed named entity recognition and linking. In 2026, the series widened its scope with two campaigns, on person–place relation extraction and on OCR post-correction.

<!-- more -->

The objectives of the first HIPE shared tasks were to 1) assess and advance the development of robust, adaptable and transferable named entity processing systems over challenging historical material, 2) contribute solid benchmark frameworks and enable performance comparison of NE processing on historical texts, and 3) foster efficient semantic indexing of historical documents in order to support scholarship on digitised cultural heritage collections.

## HIPE-2020: named entities in historical newspapers

As the first evaluation campaign of its kind on multilingual historical newspaper material, the [CLEF-HIPE-2020](https://impresso.github.io/CLEF-HIPE-2020/) edition proposed the tasks of NE recognition and classification (NERC) and entity linking (EL) in ca. 200 years of historical newspapers written in English, French and German. HIPE-2020 brought together 13 teams who submitted a total of 75 runs for 5 different task bundles. The main conclusion of this edition was that neural-based approaches can achieve good performances on historical NERC when provided with enough training data, but that progress is still needed to further improve performances, adequately handle OCR noise and small-data settings, and better address entity linking.

## HIPE-2022: more languages, domains and annotation schemas

The second edition [HIPE-2022](https://hipe-eval.github.io/HIPE-2022/) broadened the scope and confronted participants with the challenges of dealing with more languages, learning domain-specific entities, and adapting to diverse annotation schemas. HIPE-2022 objectives were to contribute new insights on how best to ensure the transferability of NE processing approaches across languages, time periods, document and annotation types in a cultural heritage context. The [HIPE-2022 data](https://github.com/hipe-eval/HIPE-2022-data) is an unprecedented asset that researchers can draw on to address the challenges posed by domain and document type changes in historical NE processing.

## HIPE-2026: who was where, and when?

[HIPE-2026](https://hipe-eval.github.io/HIPE-2026/), an evaluation lab at CLEF 2026, moved from recognising entities to extracting the relations between them. Given a historical document, systems had to decide whether it provides evidence that a person was at a place at some point before publication (*at*), or around the time of publication (*isAt*). The test data consisted of newspapers in English, French and German, and a surprise set of French literary and historiographical texts from the 16th to 18th centuries. Systems were evaluated on accuracy, generalisation and efficiency. Seventeen teams submitted 45 runs, and the results were discussed at the HIPE workshop in Jena on 22 September 2026.

Read more in our blog post on [HIPE-2026]({% post_url 2026-12-18-hipe-2026 %}), with the results, resources and publications.

## HIPE-OCRepair 2026: can LLMs repair OCR?

[HIPE-OCRepair 2026](https://hipe-eval.github.io/HIPE-OCRepair-2026/), a competition at ICDAR 2026, asked whether large language models can correct OCR errors in historical documents without altering the source. It provides a harmonised benchmark in English, French and German, covering newspapers and printed works from the 17th to the 20th century. Four teams submitted 50 runs. The best system reduced the character match error rate from 0.0226 to 0.0050, but texts with few errors remain prone to overcorrection.

Read more in our blog post on [HIPE-OCRepair 2026]({% post_url 2026-12-18-hipe-ocrepair-2026 %}), with the results, resources and publications.

## More information

For more information, please visit the [HIPE-eval website](https://hipe-eval.github.io/), which links to all campaigns, and the [HIPE-eval GitHub](https://github.com/hipe-eval) and [Zenodo](https://zenodo.org/communities/hipe-eval/?q=&l=list&p=1&s=10&sort=newest) organisations.

<!--
- [HIPE-2020 website](https://impresso.github.io/CLEF-HIPE-2020/)
- [HIPE-2022 website](https://hipe-eval.github.io/HIPE-2022/)
- [HIPE-eval GitHub organisation](https://github.com/hipe-eval) -->
