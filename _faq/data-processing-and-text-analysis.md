---
title: 'Data Processing and Text Analysis'
lang: en
order: 3
---

Impresso uses automated methods to make historical newspapers and radio broadcasts searchable and easier to explore. This section explains how transcripts are generated, how people, places, organisations and topics are identified, and how to interpret the results and limitations of these methods.

## What are OCR, OLR, METS/ALTO and ASR? {#What-OCR-AST}

### OCR converts printed text into machine-readable text, OLR identifies the structure of a page, and ASR transcribes speech. METS and ALTO are XML standards used to organise and store information about digitised documents.

<p><b>OCR — Optical Character Recognition</b></p>
<p>OCR converts the printed characters on a scanned newspaper page into machine-readable text. This makes it possible to search the text, display transcripts and perform automated linguistic analysis.</p>
<p>Impresso aligns sections of the transcript with the corresponding regions on the scanned page (the facsimile). The viewer does not highlight individual search terms on the facsimile.</p>

<p><b>OLR — Optical Layout Recognition</b></p>
<p>OLR identifies the layout and structure of a scanned page. It helps distinguish columns, headlines, paragraphs, illustrations and other elements.</p>
<p>This information can help determine which parts of a page belong together and in which order they should be read. For example, an article may extend across several columns or continue on another page.</p>

<p><b>METS and ALTO</b></p>
<p>Two XML standards are commonly used in newspaper digitisation.</p>
<ul>
  <li><a href='https://www.loc.gov/standards/mets/'>METS</a> (Metadata Encoding and Transmission Standard) describes the structure of a digitised document and links its constituent files and metadata.</li>
  <li><a href='https://www.loc.gov/standards/alto/'>ALTO</a> (Analyzed Layout and Text Object) stores recognised text and information about its position and layout on a page.</li>
</ul>
<p>Impresso converts material from different institutions into a common format for further analysis.</p>

<p><b>ASR — Automatic Speech Recognition</b></p>
<p>ASR converts spoken language into written text. The data providers use ASR to transcribe radio broadcasts and supply Impresso with both the recordings and the transcripts. Transcription methods and quality may vary between providers and collections.</p>
<p>Impresso makes these transcripts searchable. Depending on your access permissions, you can <a href='https://impresso-project.ch/app/faq#how-do-i-find-listen-to-and-cite-a-radio-broadcast'>follow the transcript while listening to the recording</a>.</p>
<p>Background noise, overlapping speakers, regional accents and historical recording quality can affect transcription accuracy.</p>
<p>Whenever the exact wording matters, compare the transcript with the original scan or recording where available.</p>

<p><b>Learn more</b></p>
<ul>
  <li><a href='https://en.wikipedia.org/w/index.php?title=Optical_character_recognition&amp;oldid=920815843'>Wikipedia “Optical Character Recognition.”</a></li>
  <li><a href='https://www.sciencedirect.com/topics/engineering/automatic-speech-recognition'>ScienceDirect “Automatic Speech Recognition - an overview.”</a></li>
  <li><a href='https://ranke2.uni.lu/u/archival-digital-turn/'>Bunout, Estelle, and Marten Düring. “The Digitisation of Newspapers: How to Turn a Page.” In <i>From the Archival to the Digital Turn · Ranke.2.</i></a></li>
</ul>
<p><b>Methods and research</b></p>
<ul>
  <li><a href='https://www.zora.uzh.ch/id/eprint/177164/'>Ströbel, Phillip Benjamin, and Simon Clematide. “Improving OCR of Black Letter in Historical Newspapers: The Unreasonable Effectiveness of HTR Models on Low-Resolution Images.”</a></li>
</ul>

## What is the OCR quality filter and why use it? {#What-does-OCR-filter-mean}

### The OCR quality filter lets you restrict your search to texts with a particular estimated recognition quality. Higher scores generally indicate more readable transcripts, although individual words may still be incorrect.

<p>The OCR quality score ranges from 0 to 1. A higher score indicates that a larger proportion of the distinct word forms assessed appear in the reference vocabulary. See <a href='https://impresso-project.ch/app/faq#What-OCR'>How does Impresso estimate OCR quality?</a> for a worked example.</p>

<p><b>How to use the filter</b></p>
<ol>
  <li>Locate <b>OCR quality</b> in the search filters.</li>
  <li>Move the sliders to select the desired range.</li>
  <li>Click <b>Apply</b> to update your results.</li>
</ol>
<p>For example, to focus on relatively readable material, move the left slider to 80 and leave the right slider at its maximum. The selected range appears as <b>OCR quality [0.8 to 1]</b> after you apply the filter.</p>
<p><img src='/assets/images/faqs/ocr-filter-2x.png' alt='OCR quality histogram with the lower slider at 80, corresponding to a minimum score of 0.8.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 200;'></p>

<p><b>When should I use it?</b></p>
<p>A minimum OCR quality threshold can be useful when you want to read large numbers of transcripts, analyse vocabulary or work with automatically extracted information.</p>
<p>Applying a threshold can also introduce a bias into your selection. Some newspapers, periods, languages and printing styles may have systematically lower scores than others.</p>
<p>Before excluding lower-quality material, compare your results with and without the filter. Check whether particular sources or periods disappear from your selection.</p>

## How does Impresso estimate OCR quality? {#What-OCR}

### Impresso estimates OCR quality by checking how many distinct word forms in a transcript are found in a reference vocabulary. This gives an indication of text quality without requiring a manually corrected transcription.

<p><b>Why does OCR quality vary?</b></p>
<p>The Impresso corpus brings together material digitised by different institutions at different times and with different technologies. Recognition quality depends on the condition of the newspaper, the quality of the scan, the typeface and the complexity of the page layout.</p>
<p>Historical typefaces such as Fraktur, mixtures of Fraktur and Antiqua, ligatures and unusual spelling conventions can make recognition particularly difficult.</p>

<p><b>How is the score calculated?</b></p>
<p>Impresso splits the transcript into units called tokens and checks them against a reference vocabulary for the relevant language. Each distinct token contributes once, regardless of how often it occurs in the text.</p>
<p><b>OCR quality score = distinct tokens found in the vocabulary ÷ all distinct tokens assessed</b></p>

<p><b>Example from a historical newspaper</b></p>
<p>Compare this extract from <i>D’Wäschfra</i> (6 January 1884, p. 1) with its OCR transcript.</p>
<p><img src='/assets/images/faqs/ocr-quality.png' alt='Scanned German poem beginning “Zum Abschied hat das alte Jahr” in D’Wäschfra.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 174;'></p>
<blockquote><p>Zum Abschied hat das alte Jahr schon wieder ]<br>
Die Hand gereicht und Lebewohl gesagt.<br>
Der dunkle Zritenvorhang rauschte nieder —<br>
Em mues Stück beginnt — und Alles fragt :<br>
Was bringt es uns ?— Sind's Lust-, sind's Trauerlieder?<br>
Wird froh gelacht? Wird thräuenvoll geklagt?<br>
Die Coreff blickt zurück iv's Jahr, das alte,<br>
Damit das neue sich vor ihr entfalte.</p></blockquote>
<p>In the fourth line, the scan reads <i>Ein neues Stück</i>, but the transcript reads <i>Em mues Stück</i>.</p>
<p>With version 1.0.6 of the German OCR quality assessment vocabulary, the system recognises 45 of the 48 distinct tokens in this transcript. The score is 45 ÷ 48 = 0.9375, or approximately 0.94.</p>
<p>The result depends on how the text is split into tokens and which vocabulary is used. With version 2.0.1, the same transcript yields 45 recognised tokens out of 55, or approximately 0.82. The scan and transcript are identical in both calculations.</p>

<p><b>What are the limitations?</b></p>
<p>Some correctly recognised words may be absent from the reference vocabulary, especially historical spellings, uncommon surnames, place names and specialised terminology.</p>
<p>Conversely, an OCR error may produce another valid word. For example, the French word <i>mer</i> (sea) might be misread as <i>mur</i> (wall). Both words occur in French, so a vocabulary-based assessment may overlook the error.</p>
<p>A score of 0.94 does not mean that 94% of the characters or words were transcribed correctly. For research that depends on precise wording, compare the transcript with the original document.</p>

<p><b>Methods and research</b></p>
<ul>
  <li><a href='https://www.zora.uzh.ch/id/eprint/234886/1/Stroebel_Phillip_Benjamin_Dissertation.pdf#%5B%7B%22num%22%3A116%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C85.039%2C714.556%2Cnull%5D'>Ströbel, Phillip. “Evaluation Methods for ATR in the Absence of a Ground Truth.” <i>Flexible Techniques for Automatic Text Recognition of Historical Documents</i>, chap. 5, University of Zurich, 2023. PhD dissertation.</a></li>
</ul>
<p><b>Try it yourself</b></p>
<ul>
  <li><a href='https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/ocrqa_pipeline_demo.ipynb'>Impresso OCR quality assessment notebook</a></li>
  <li><a href='https://github.com/impresso/impresso-pipelines'>Impresso processing pipelines</a></li>
</ul>

## How are content item types identified? {#metadata-category-article-type}

### The Item type filter distinguishes different kinds of content, such as articles, advertisements, obituaries and radio documentaries. These classifications depend on the material supplied by partner institutions and the processing applied to it.

<p><b>Newspapers</b></p>
<p>During digitisation, newspaper pages may be divided into individual content items. Layout and visual appearance can help identify different types of material.</p>
<p>For example, an obituary may be recognisable by its distinctive border, typography and arrangement of names. Advertisements may also have characteristic layouts.</p>
<p><img src='/assets/images/faqs/obituary1-screen.png' alt='German death notice with a dark border and the name Michel Mayrisch in large Fraktur type.' style='width: 282px; max-width: 100%; height: auto; aspect-ratio: 282 / 399;'></p>
<p>Obituary in <a href='https://impresso-project.ch/app/issue/lunion-1867-02-28-a/view?p=4&amp;articleId=i0034'><i>L’Union</i>, 28 February 1867, p. 4</a>. Accessed 22 April 2025.</p>
<p><img src='/assets/images/faqs/obituary2-screen.png' alt='French death notice for Victor Prost with his name centred in large type inside a black border.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 275;'></p>
<p>Obituary in <a href='https://impresso-project.ch/app/issue/luxland-1959-06-12-a/view?p=2&amp;articleId=i0140'><i>d’Letzeburger Land</i>, 12 June 1959, p. 2</a>. Accessed 22 April 2025.</p>
<p>Partner institutions have followed different digitisation and classification practices. Some have identified advertisements, obituaries and weather reports separately, while others have provided less detailed classifications.</p>
<p>Impresso also uses automated classification methods to identify particular types of content, such as advertisements.</p>

<p><b>Radio broadcasts</b></p>
<p>For radio material, item types describe the nature of the broadcast or segment. For example, a content item may be classified as a radio documentary. The available classifications depend on the information supplied by the archive and the processing of the recording.</p>

<p><b>Which filter should I use?</b></p>
<ul>
  <li><b>Source medium</b> describes the medium in which the material was originally distributed, such as print.</li>
  <li><b>Media type</b> describes the kind of media source, such as a newspaper.</li>
  <li><b>Item type</b> describes the individual content item, such as an advertisement.</li>
</ul>

<p><b>Are classifications complete?</b></p>
<p>Classification coverage varies across sources and periods. An item without a particular label may still belong to that category.</p>
<p>If you are studying advertisements or obituaries, inspect a sample of the underlying material before drawing conclusions from the number of classified items.</p>

## What is article segmentation, and why are some results full pages? {#what-is-article-segmentation}

### Article segmentation divides newspaper pages into articles, advertisements and other content items. Where it is not available, each page is one content item. Keep this in mind when you count, filter or compare results.

<p>Whether the articles of a newspaper are segmented depends on the digitisation and on the material supplied by the partner institutions. Some newspapers in Impresso have separate articles, others only have full pages.</p>

<p><b>How do I recognise full pages?</b></p>
<ul>
  <li><b>In the search results:</b> the item type is <b>full page (not segmented)</b> instead of, for example, <b>article</b> or <b>advertisement</b>.</li>
  <li><b>For a newspaper:</b> open its page and look for <b>Article segmentation</b> in the <b>List of Metadata</b>. The value is <b>Available</b>, <b>Not available</b> or <b>Unknown</b>. The list of media sources shows it as well.</li>
</ul>
<p><b>Unknown</b> means that the information is missing in our metadata. In that case, look at the item types of the search results.</p>

<p><b>What does this mean for my search?</b></p>
<ul>
  <li><b>Number of results.</b> Impresso counts content items. Suppose that three articles on the same page mention <i>grippe</i>. With segmentation, you get three results; without it, one.</li>
  <li><b>Combined keywords.</b> If you combine two words with AND, a full page matches even if the words occur in two unrelated articles.</li>
  <li><b>Topics and named entities.</b> On a full page, they come from everything printed on the page, not from a single article.</li>
  <li><b>Transcript length.</b> A full page usually has a longer transcript than an article, so a filter by transcript length can favour or remove full pages.</li>
  <li><b>Item types.</b> Advertisements or obituaries on a full page are not separate items, so the Item type filter cannot find them.</li>
</ul>

<p><b>How can I compare newspapers fairly?</b></p>
<ul>
  <li>Compare newspapers that are all segmented, or all not segmented.</li>
  <li>Use the <b>Item type</b> filter in <a href='https://impresso-project.ch/app/search'>Search Text</a> to restrict your search to full pages, or to item types such as <b>article</b>.</li>
  <li>Use the <a href='https://impresso-project.ch/app/faq#what-are-ngram'>Ngram Viewer</a> to compare how often a word is used. It counts the occurrences of the word per million tokens, so the division into articles matters much less.</li>
  <li>Be careful with the <a href='https://impresso-project.ch/app/faq#relative-vs-absolute-year-graph'>% view</a> of the timeline. It divides by the number of content items, and this number depends on the segmentation too.</li>
</ul>

<p><b>Is the segmentation always correct?</b></p>
<p>No. An article can be split into several items, or several articles can be joined in one. Compare the transcript with the facsimile if the exact limits of an article matter for your research.</p>

## How is the language of a content item determined? {#how-is-the-language-of-a-content-item-determined}

### The Language filter finds items classified in the language you select. For historical newspapers, Impresso combines predictions from several automatic language identification systems with information about the languages used in each newspaper.

<p><b>Why is language identification necessary?</b></p>
<p>Language information supplied by partner institutions can be incomplete, missing or inaccurate. A newspaper may also publish material in several languages within a single issue.</p>

<p><b>How does language identification work?</b></p>
<p>Several systems analyse the text of each content item and predict its language. Impresso trained one of these systems specifically on historical newspaper material, including items from multilingual newspapers in Luxembourg.</p>
<p>Impresso then applies a set of rules to combine these predictions, taking into account how frequently each language occurs in the newspaper as a whole.</p>

<p><b>What are the limitations?</b></p>
<p>Each newspaper item receives a single language label, even when it contains passages in several languages. For example, an advertisement containing both German and French may be classified as German. A search restricted to French would then miss it.</p>
<p>Historical spelling and OCR errors can make language identification difficult. Short texts and lists of names, such as sports results, may also offer few clues about the language.</p>
<p>If you are studying multilingual material, try repeating your search without the Language filter to see which relevant items you may have missed.</p>

<p><b>Further reading</b></p>
<p>The <a href='https://github.com/impresso/impresso-language-identification-cookbook'>Impresso Language Identification Cookbook</a> describes the systems and rules used to classify newspaper items.</p>

## What is named entity processing? {#what-is-nep}

### Named entity processing automatically identifies names in texts, classifies them into categories such as people, locations and organisations, and, where possible, links them to the particular people, places or organisations they refer to.

<p>Named entity processing helps researchers explore who and what is mentioned in historical sources, where events took place and how references to particular people, places and organisations change over time.</p>
<p>Impresso uses two complementary machine learning models to perform this task.</p>

<p><b>Recognising and classifying names</b></p>
<p>Named entity recognition (NER) identifies names in a text and assigns them to categories.</p>
<p>Consider the following example.</p>
<blockquote><p>Marie Curie travelled from Paris to visit the University of Zurich.</p></blockquote>
<p>The system may identify three named entity mentions.</p>
<table class='table table-sm'>
  <thead><tr><th>Mention</th><th>Category</th></tr></thead>
  <tbody>
    <tr><td>Marie Curie</td><td>Person</td></tr>
    <tr><td>Paris</td><td>Location</td></tr>
    <tr><td>University of Zurich</td><td>Organisation</td></tr>
  </tbody>
</table>
<p>Impresso uses a multilingual language model trained on examples from historical newspapers in which researchers have manually identified and classified names. The model learns to recognise names from their spelling and the context in which they appear.</p>
<p>The model can also recognise products, dates and times. The Impresso Web App currently provides general <a href='https://impresso-project.ch/app/faq#what-do-person-location-and-organisation-filters-match'>named entity filters</a> for people, locations and organisations.</p>

<p><b>Linking names to entities</b></p>
<p>Named entity linking (NEL) attempts to determine which particular person, place or organisation a mention refers to.</p>
<p>Consider the following examples.</p>
<ul>
  <li><i>Washington commanded the army.</i></li>
  <li><i>The embassy opened in Washington.</i></li>
  <li><i>The newspaper was published in the state of Washington.</i></li>
</ul>
<p>The same name refers to a person, a city and a state respectively.</p>
<p>Impresso uses a second multilingual language model to identify the most likely Wikipedia entry for a mention in its context. Where possible, the corresponding Wikidata identifier is then retrieved.</p>
<p>Wikidata assigns a unique identifier to each entity. This allows references in different languages and spelling variants to be associated with the same person, place or organisation.</p>
<p>For example, <i>Zürich</i>, <i>Zurich</i> and <i>Zurigo</i> may all refer to the same Swiss city.</p>

<p><b>Try it yourself</b></p>
<p>Explore the two stages of named entity processing in Impresso’s interactive demonstrations.</p>
<ul>
  <li><a href='https://huggingface.co/spaces/impresso-project/multilingual-named-entity-recognition'>Multilingual Named Entity Recognition</a> illustrates how names are identified and classified in a text.</li>
  <li><a href='https://huggingface.co/spaces/impresso-project/multilingual-entity-linking'>Multilingual Entity Linking</a> illustrates how a name is associated with an entry in a knowledge base.</li>
</ul>
<p>Try the three examples containing <i>Washington</i> above. How does the surrounding text affect the category and the suggested link?</p>
<p>The demonstrations illustrate the principles of named entity processing. Their results may differ from the annotations available in the Impresso corpus.</p>

<p><b>Why is this useful?</b></p>
<p>You can use <a href='https://impresso-project.ch/app/faq#what-do-person-location-and-organisation-filters-match'>named entity filters</a> to refine searches and investigate relationships between people, places and organisations.</p>
<p>Recognition and linking are automated processes. Some names may be missed, incorrectly classified or linked to the wrong entity.</p>

<p><b>How can I process my own texts?</b></p>
<p>The Impresso Datalab notebook <a href='https://impresso-project.ch/datalab/notebooks/ne-processing-with-impresso-hf/'>Named Entity Processing with Impresso Models</a> shows you how to perform the following tasks.</p>
<ul>
  <li>Identify and classify names in historical texts.</li>
  <li>Link mentions to Wikipedia and Wikidata.</li>
  <li>Inspect confidence scores and unsuccessful links.</li>
  <li>Apply the models to your own texts.</li>
</ul>

<p><b>Further reading</b></p>
<ul>
  <li><a href='https://huggingface.co/impresso-project/ner-hipe2020-mmbert-base-final'>Impresso named entity recognition model</a></li>
  <li><a href='https://huggingface.co/impresso-project/nel-mgenre-multilingual'>Impresso named entity linking model</a></li>
</ul>
<p><b>Methods and research</b></p>
<ul>
  <li><a href='https://doi.org/10.1075/li.30.1.03nad'>Nadeau, David, and Satoshi Sekine. A survey of named entity recognition and classification. Lingvisticae Investigationes, 2007.</a></li>
  <li><a href='https://hal.science/hal-01359440'>Nouvel, Damien, Maud Ehrmann, and Sophie Rosset. Named Entities for Computational Linguistics. Wiley, 2016.</a></li>
  <li><a href='https://tel.archives-ouvertes.fr/tel-01639190'>Ehrmann, Maud. Les Entités Nommées, de la linguistique au TAL : Statut théorique et méthodes de désambiguïsation. Informatique et langage [cs.CL], Paris Diderot University, 2008.</a></li>
</ul>

## What is the difference between a mention and a linked entity? {#what-is-the-difference-between-a-mention-and-a-linked-entity}

### A mention is an occurrence of a name in a text. A linked entity is the particular person, place or organisation that the system has associated with that mention. Several mentions can refer to the same entity.

<p>Consider the following example.</p>
<blockquote><p>Marie Curie arrived in Paris yesterday. Madame Curie will deliver a lecture tomorrow.</p></blockquote>
<p>The text contains three named entity mentions.</p>
<table class='table table-sm'>
  <thead><tr><th>Mention</th><th>Category</th><th>Linked entity</th></tr></thead>
  <tbody>
    <tr><td>Marie Curie</td><td>Person</td><td>Marie Curie</td></tr>
    <tr><td>Paris</td><td>Location</td><td>Paris</td></tr>
    <tr><td>Madame Curie</td><td>Person</td><td>Marie Curie</td></tr>
  </tbody>
</table>
<p>If the system identifies and links all three mentions correctly, the text contains <b>three mentions of two distinct entities</b>.</p>

<p><b>Different names for the same entity</b></p>
<p>Historical newspapers may refer to the same person in several ways.</p>
<ul>
  <li>Marie Curie</li>
  <li>Madame Curie</li>
  <li>Mme Curie</li>
  <li>Marie Skłodowska-Curie</li>
</ul>
<p>Entity linking can associate these different forms with the same Wikidata identifier. This makes it possible to explore references to a person across newspapers, languages and spelling conventions.</p>
<p>In <b>Search Text</b>, click a name in the <b>Person</b> filter to preview the entity. Marie Curie’s preview shows her Wikidata identifier, <b>Q7186</b>, and the number of content items mentioning her each year.</p>
<p><img src='/assets/images/faqs/entity-preview-2x.png' alt='Marie Curie’s person preview with her Wikidata identifier Q7186, biographical details and a timeline of content items mentioning her.' style='width: 312px; max-width: 100%; height: auto; aspect-ratio: 312 / 400;'></p>

<p><b>The same name for different entities</b></p>
<p>Conversely, the same name can refer to several different entities.</p>
<p>For example, <i>Curie</i> may refer to Marie Curie, Pierre Curie or another member of the Curie family.</p>
<p>The system uses the surrounding text to determine which interpretation is most likely.</p>

<p><b>What happens when a mention cannot be linked?</b></p>
<p>A name may be correctly recognised and classified even when the system cannot determine whom or what it refers to. This can happen for several reasons.</p>
<ul>
  <li>The surrounding text provides too little information.</li>
  <li>Several people or places have the same name.</li>
  <li>The name has been incorrectly transcribed.</li>
  <li>The person, place or organisation has no corresponding entry in the reference knowledge base.</li>
</ul>
<p>For example, a local newspaper may mention a village schoolteacher who has no Wikipedia article or Wikidata entry.</p>
<p>The system can still recognise the name as a person’s name, even though it cannot link it to a specific individual.</p>

<p><b>Why does this distinction matter?</b></p>
<p>The number of mentions, the number of distinct entities and the number of content items containing these mentions answer different research questions.</p>
<p>Imagine that Marie Curie is mentioned five times in one article and twice in another.</p>
<table class='table table-sm'>
  <thead><tr><th>What is counted?</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>Mentions of Marie Curie</td><td>7</td></tr>
    <tr><td>Distinct people represented by these mentions</td><td>1</td></tr>
    <tr><td>Content items mentioning Marie Curie</td><td>2</td></tr>
  </tbody>
</table>
<p>When interpreting search results and visualisations, check which of these quantities is being counted.</p>
<p>See also <a href='https://impresso-project.ch/app/faq#what-do-person-location-and-organisation-filters-match'>What do the Person, Location and Organisation filters match?</a></p>

## What do the Person, Location and Organisation filters match? {#what-do-person-location-and-organisation-filters-match}

### These filters find content items that mention particular people, places or organisations. An entity may be mentioned only briefly, even when the main subject is something else. The Location filter refers to places mentioned in the text, regardless of where the newspaper was published.

<p>In <a href='https://impresso-project.ch/app/search'>Search Text</a>, expand a filter to see the names available for your current search.</p>
<p><img src='/assets/images/faqs/entity-filters-2x.png' alt='Person, Location and Organisation in the search sidebar, each with a plus button to expand the list.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 222;'></p>

<p><b>Person</b></p>
<p>Use <b>Person</b> to find references to individuals, such as Albert Einstein or Marie Curie. An article mentioning Einstein in a discussion of scientific developments may appear alongside articles devoted entirely to his life and work.</p>

<p><b>Location</b></p>
<p>Use <b>Location</b> to find references to geographical places, such as Zurich or New York.</p>
<p>A newspaper published in Luxembourg may mention Zurich. To restrict your search by where a newspaper was published, use <b>Country of publication</b>. To select a particular newspaper, use <b>Media source</b>.</p>

<p><b>Organisation</b></p>
<p>Use <b>Organisation</b> to find references to institutions, associations, companies and other organisations, such as the International Olympic Committee.</p>

<p><b>How does this differ from a keyword search?</b></p>
<p>A keyword search looks for matching text in the transcript. An entity filter uses the results of automated <a href='https://impresso-project.ch/app/faq#what-is-nep'>named entity recognition and linking</a>.</p>
<p>Consider a search for Marie Curie.</p>
<table class='table table-sm'>
  <thead><tr><th>Search</th><th>What it can retrieve</th></tr></thead>
  <tbody>
    <tr><td>Keyword <i>Curie</i></td><td>References to Marie Curie, Pierre Curie and other occurrences of the word.</td></tr>
    <tr><td>Exact phrase <i>Marie Curie</i></td><td>Occurrences of this particular sequence of words.</td></tr>
    <tr><td>Person filter <i>Marie Curie</i></td><td>References that the system has associated with Marie Curie, potentially including other forms of her name.</td></tr>
  </tbody>
</table>
<p>Entity filters can therefore help you find references expressed in different ways and distinguish between people, places or organisations with similar names.</p>

<p><b>Why are some references missing?</b></p>
<p>Impresso uses confidence scores to assess how certain the models are about recognising and linking a name.</p>
<p>Only identifications that meet the required confidence thresholds are included in the entity index used by the Web App.</p>
<p>This reduces the number of incorrect identifications, but it also means that some genuine references are missing.</p>
<p>For example, an article containing <i>Mme Curie</i> may be absent from the results of the <b>Person</b> filter for Marie Curie if the system could not reliably identify which member of the Curie family was meant.</p>

<p><b>How can I make my search more comprehensive?</b></p>
<ul>
  <li>Compare the results of an entity filter with those of a keyword search.</li>
  <li>Try alternative spellings, abbreviations and names in different languages.</li>
  <li>Examine examples that appear in one set of results but are missing from the other.</li>
  <li>Check the original sources where available.</li>
</ul>
<p>For an explanation of how individual occurrences of names are associated with entities, see <a href='https://impresso-project.ch/app/faq#what-is-the-difference-between-a-mention-and-a-linked-entity'>What is the difference between a mention and a linked entity?</a></p>

## Why are there errors in transcripts and named entities? {#i-have-noticed-mistakes}

### Transcription and named entity processing are automated. Errors can occur when recognising text or speech, identifying names, assigning categories or linking names to particular entities. Compare the results with the original sources whenever possible.

<p><b>Errors in transcripts</b></p>
<p>Newspaper scans may contain damaged characters, faded print, unusual typefaces or complicated layouts. These can lead to missing words, incorrect characters or text appearing in the wrong order.</p>
<p>For example, if optical character recognition transcribes <i>Marie Curie</i> as <i>Marie Curle</i>, the system may fail to recognise or correctly identify her name.</p>

<p><b>Why can a radio transcript be wrong even when the speech is clear?</b></p>
<p>Background noise and unfamiliar names can cause errors in the automatic speech recognition (ASR) transcripts supplied by the radio archives. Even clearly audible speech can be misrecognised when speakers switch languages, when several people speak at once or when a translated voice-over overlaps with the original speech.</p>
<p>For example, listen from <b>17:09</b> in this <a href='https://impresso-project.ch/app/audio-content-item/j_midi-1992-09-24-a-i0001'>interview with Roy Lichtenstein broadcast on 24 September 1992</a>. The interviewer speaks French and Lichtenstein replies in English. Before the French voice-over begins, the transcript renders part of his reply as unrelated French words, including the name <i>Gwenaëlle</i>, which he never says in this passage.</p>
<p>Such errors can cause keyword searches to miss relevant passages or return misleading matches. They can also affect subsequent analyses of the transcript, including named entity recognition and topic modelling.</p>

<p><b>Errors in named entity recognition</b></p>
<p>Even when the transcript is correct, the system may make several kinds of mistakes.</p>
<ul>
  <li>Fail to detect a name.</li>
  <li>Identify an ordinary word as a name.</li>
  <li>Recognise only part of a name.</li>
  <li>Assign a name to the wrong category.</li>
</ul>
<p>Historical spelling conventions, abbreviations and unfamiliar names can make recognition particularly challenging.</p>

<p><b>Errors in entity linking</b></p>
<p>A name may be correctly recognised but associated with the wrong entity.</p>
<p>For example, a reference to <i>Cambridge</i> may be linked to the city in England although the article is discussing Cambridge, Massachusetts.</p>
<p>Historical sources also pose particular challenges because different people, organisations and places may have shared the same name at different times.</p>

<p><b>How does Impresso reduce these errors?</b></p>
<p>Impresso uses confidence scores and additional checks to identify potentially unreliable links.</p>
<p>For example, where the relevant dates are available, the system can discard a proposed link to a person born after the newspaper article was published.</p>
<p>It also checks whether information in Wikidata is compatible with the identified entity and whether the proposed link leads to a Wikipedia disambiguation page.</p>
<p>These checks reduce errors, although some incorrect links remain and some correct links may be discarded.</p>

<p><b>Are all historical people, places and organisations equally well represented?</b></p>
<p>The information available in Wikipedia and Wikidata varies considerably.</p>
<p>Prominent historical figures and major cities are generally better documented than local individuals, small associations or short-lived businesses.</p>
<p>The models may also perform differently across languages, historical periods, publication types and levels of transcription quality.</p>
<p>Keep these differences in mind when comparing the visibility of people, places and organisations in historical sources. A low number of identified references may partly reflect limitations of the automated processing or the available knowledge bases.</p>

<p><b>What can I do?</b></p>
<ul>
  <li>Compare the transcript with the original scan or recording where available.</li>
  <li>Check the context in which a name appears.</li>
  <li>Inspect the information associated with a linked entity.</li>
  <li>Try alternative spellings and compare entity filters with keyword searches.</li>
  <li>Examine several examples before drawing conclusions from automatically generated statistics.</li>
</ul>
<p>To <a href='https://impresso-project.ch/app/faq#i-would-like-to-give-feedback'>report a problem</a>, use <b>Send feedback</b> and include a link to the affected item, a description of the error and, where possible, the expected reading or identification.</p>

## What is topic modelling? {#what-is-topic-modeling}

### Topic modelling is a statistical method that identifies groups of words that frequently occur together in a collection of texts. These groups, called topics, can help reveal recurring themes, subjects and types of content.

<p>For example, a topic containing the words <i>school</i>, <i>teacher</i>, <i>pupil</i>, <i>examination</i> and <i>university</i> may reflect discussions about education.</p>
<p>A topic containing <i>price</i>, <i>market</i>, <i>wheat</i>, <i>flour</i> and <i>trade</i> may reflect agricultural markets or commodity prices.</p>
<p>Researchers do not need to define all these categories in advance. The model learns patterns of word use from the texts. The topics it identifies depend on which texts and words the researchers include and how many topics they ask the model to find.</p>

<p><b>Can a document have several topics?</b></p>
<p>Yes. An article about the construction of a new school might combine topics associated with education, municipal politics and public expenditure.</p>
<p>The model estimates the proportion of each topic in a document. These estimates are useful for comparing trends across many documents. Interpret them with caution for individual articles.</p>

<p><b>Does every topic represent a historical theme?</b></p>
<p>Some topics reflect recurring subjects, while others capture particular writing styles, newspaper sections, advertisements or recurring text recognition errors.</p>
<p>To interpret a topic, examine both its characteristic words and the documents associated with it.</p>

<p><b>Learn more</b></p>
<ul>
  <li><a href='https://tedunderwood.com/2012/04/07/topic-modeling-made-just-simple-enough/'>Underwood, Ted. Topic Modeling Made Just Simple Enough. The Stone and the Shell (blog), April 7, 2012.</a></li>
</ul>
<p><b>Methods and research</b></p>
<ul>
  <li><a href='https://doi.org/10.1037/0033-295X.114.2.211'>Griffiths, Thomas L., Mark Steyvers, and Joshua B. Tenenbaum. Topics in Semantic Representation. Psychological Review, 2007.</a></li>
  <li><a href='https://doi.org/10.1145/2133806.2133826'>Blei, D. M. Probabilistic Topic Models. Communications of the ACM, 2012.</a></li>
  <li><a href='https://www.uni.lu/c2dh-en/articles/nibbling-at-text-identifying-discourses-on-europe-in-a-large-collection-of-historical-newspapers-using-topic-modelling/'>Nibbling at Text: Identifying Discourses on Europe in a Large Collection of Historical Newspapers Using Topic Modelling.</a></li>
</ul>

## How was topic modelling applied to the Impresso corpus? {#how-topic}

### Impresso uses separate topic models for English, French, German and Luxembourgish. Each model contains 100 topics learned from historical newspaper texts. Impresso applies these models to individual content items to support exploration and filtering.

<p><b>How were the models trained?</b></p>
<p>Impresso uses Latent Dirichlet Allocation (LDA), a statistical topic modelling method implemented in the <a href='https://mimno.github.io/Mallet/index'>MALLET</a> software package. The following steps describe the version 3.0 models in the <a href='https://impresso-project.ch/app/topics'>Topics explorer</a>.</p>
<ol>
  <li><b>Language identification.</b> The language of a text determines which language-specific processing to apply.</li>
  <li><b>Linguistic analysis.</b> Words are analysed to identify their grammatical category and base form.</li>
  <li><b>Vocabulary preparation.</b> Nouns and proper nouns are selected, and word forms are normalised to make recurring patterns easier to identify.</li>
  <li><b>Sampling.</b> Impresso samples articles separately for each newspaper and decade. Limiting the number of articles from each group reduces the influence of large newspapers and periods with particularly extensive coverage.</li>
  <li><b>Model training.</b> MALLET estimates which words tend to occur together and how strongly they are associated with each topic.</li>
  <li><b>Topic labelling.</b> A generative AI model suggests a label for each topic based on its characteristic words.</li>
  <li><b>Topic inference.</b> Impresso uses the trained models to estimate the mix of topics in individual texts, including articles outside the training sample.</li>
</ol>

<p><b>Why are there 100 topics per language?</b></p>
<p>The number of topics is a modelling choice. A smaller number tends to produce broader topics, while a larger number can reveal more specific distinctions. Impresso uses 100 topics per language to provide a manageable set of topics for exploration.</p>

<p><b>Can I compare topics across languages?</b></p>
<p>Each language has its own model. Topics in different languages may describe similar subjects, but they are learned independently.</p>
<p>For example, a French topic about education does not necessarily have an exact German or English equivalent. Compare their characteristic words and associated documents before treating them as corresponding topics.</p>

<p><b>Can I generate topics for my own collection?</b></p>
<p>Applying a search filter or selecting a personal collection changes the material you are exploring. It does not train a new topic model.</p>
<p>To identify topics specific to your research collection, you can train a separate model using text that you are permitted to export and analyse.</p>

<p><b>Methods and research</b></p>
<p>For an overview of how Impresso selects articles, trains the models and generates topic labels, see <a href='https://github.com/impresso/impresso-mallet-topic-modeling/blob/main/documentation/topic-modeling-overview.md'>Topic Modeling Historical Newspapers in Impresso</a>.</p>
<p>For historical background, see Impresso’s <a href='https://impresso-project.ch/documentation/nlp/2018/09/07/tradingzone-tm.html'>2018 introduction to topic modelling on historical newspapers</a>.</p>

## How are topic labels generated, and how reliable are they? {#how-are-topic-labels-generated}

### Impresso uses generative AI to suggest a label for each topic based on its characteristic words. A label can help you find relevant material, but it may be misleading. Check the words and read several associated documents before drawing conclusions.

<p><b>How does the AI choose a label?</b></p>
<p>Once the statistical model has identified the topics, Impresso gives a language model from OpenAI the highest-weighted words for each topic, along with the language and the name of the topic model. The language model suggests a short English label and a longer description. It does not read the original articles.</p>
<p>For example, the French words <i>ecole</i>, <i>professeur</i>, <i>eleve</i>, <i>examen</i> and <i>universite</i> suggest the label <a href='https://impresso-project.ch/app/topics/tm-fr-all-v3.0_tp87_fr/metadata'>Education and schools</a>.</p>

<p><b>How can I check a label?</b></p>
<p>Open the topic and select <b>Metadata</b>. Under <b>Topic details</b>, you can see how the AI has interpreted the topic.</p>
<p><img src='/assets/images/faqs/topic-details-2x.png' alt='Topic details for Education and schools. The category is family everyday life, confidence is high and the label source is OpenAI.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 75;'></p>
<ul>
  <li><b>Category</b> gives a broad classification, such as political news, advertisements or OCR noise.</li>
  <li><b>Confidence</b> indicates how confident the AI is in its interpretation of the words (high, medium or low).</li>
  <li><b>Label source</b> identifies the provider of the AI model that generated the label.</li>
</ul>
<p>Under <b>Terms</b>, compare the <b>Representative terms</b> selected by the AI with the full list shown under <b>Words and relevance</b>.</p>

<p><b>Can a label be misleading even when confidence is high?</b></p>
<p>Yes. Confidence refers to the AI’s interpretation of the word list. It tells you neither how strongly a particular article is associated with the topic nor whether the label is historically accurate.</p>
<p>For example, the French topic <a href='https://impresso-project.ch/app/topics/tm-fr-all-v3.0_tp09_fr/metadata'>OCR measurement fragments</a> has high confidence. Its label draws attention to possible text recognition errors such as the fragments <i>ment</i> and <i>tion</i>. Yet several of its highest-weighted words, including <i>gramme</i> and <i>degre</i>, refer to units of measurement.</p>
<p>Select <b>Content items</b> and read several examples to see how the words are used in context.</p>

## How can I interpret and use topics? {#how-to-read-the-topics}

### A topic is a group of words that frequently occur together. Look at its characteristic words and examine several associated content items to understand what it represents. Use the Topic filter to explore or refine your search results.

<p><b>How to explore a topic</b></p>
<ol>
  <li>Open <a href='https://impresso-project.ch/app/topics'>Topics</a> or expand the <b>Topic</b> filter in Search Text.</li>
  <li>Examine the topic label and its characteristic words.</li>
  <li>In Topics, open the topic and select <b>Metadata</b> to inspect its terms and weights.</li>
  <li>Select <b>Content items</b> and read several examples to check whether the topic corresponds to your research interests.</li>
</ol>

<p><b>Example — Education and schools</b></p>
<p>The French topic <a href='https://impresso-project.ch/app/topics/tm-fr-all-v3.0_tp87_fr/metadata'>Education and schools</a> has the following representative terms.</p>
<p><i>ecole · professeur · eleve · examen · universite</i></p>
<p>These words suggest a connection with schools, teachers, pupils, examinations and universities.</p>
<p><img src='/assets/images/faqs/topic-education-2x.png' alt='Metadata for the French topic Education and schools. The word ecole has a weight of 6.71% and cours has a weight of 3.27%.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 208;'></p>

<p><b>How do Representative terms and Words and relevance differ?</b></p>
<p>Under <b>Representative terms</b>, you can see the words the AI selected to illustrate the label. Under <b>Words and relevance</b>, you can see how the statistical model ranks words by their probability within the topic.</p>
<p>For example, <i>cours</i> has the second highest weight (3.27%) in <i>Education and schools</i>, although the AI did not select it as a representative term.</p>
<p>Some words appear without accents or in their base form because of the linguistic preprocessing used for topic modelling.</p>

<p><b>How can topics improve my search?</b></p>
<p>Suppose you are researching the history of education. A keyword search for <i>école</i> retrieves texts containing that word. The education topic can help you discover related material that uses other vocabulary.</p>
<p>You can also combine a topic with a keyword, date range or media source to investigate a more specific question.</p>

<p><b>Learn more</b></p>
<ul>
  <li>See <a href='https://impresso-project.ch/app/faq#how-are-topic-labels-generated'>How are topic labels generated, and how reliable are they?</a> for guidance on interpreting labels and confidence ratings.</li>
  <li>Use the <a href='https://huggingface.co/spaces/simon-clmtd/topics-exploration-v3'>Impresso Topic Explorer</a> on Hugging Face to compare the relative frequency of topics across decades within a language.</li>
</ul>

## What are word embeddings and how can they improve my search? {#how-are-word-embeddings-generated}

### Word embeddings help you discover words that occur in similar contexts. Use Add similar words to find related terms, spelling variants and possible recognition errors that you may want to include in your keyword search.

<p><b>How do word embeddings work?</b></p>
<p>A word embedding represents a word as a sequence of numbers, called a vector. These representations are learned from large collections of texts.</p>
<p>Words that frequently occur in similar contexts tend to have similar representations. Impresso uses this information to suggest other words that may be relevant to your search.</p>

<p><b>What kinds of suggestions can I expect?</b></p>
<ul>
  <li><b>Related concepts.</b> A French search for <i>armistice</i> may suggest <i>hostilités</i> or <i>capitulation</i>.</li>
  <li><b>Word forms and spelling variants.</b> Historical and modern forms of a word may occur in similar contexts.</li>
  <li><b>Recognition errors.</b> Frequently misrecognised words can acquire similar representations to their correctly recognised counterparts. For example, the German word <i>Eidgenossenschaft</i> may appear as <i>Eidgenoffenschast</i> because of difficulties recognising the typeface.</li>
</ul>

<p><b>How can I use similar words in my search?</b></p>
<p>To broaden an existing keyword filter, add alternatives to it with OR.</p>
<ol>
  <li>Enter a keyword such as <i>armistice</i> in <b>Search Text</b> and press Enter.</li>
  <li>Open the keyword filter and select <b>‘OR’ similar …</b>.</li>
  <li>Check the word and language, then select <b>Search</b>.</li>
  <li>Select the alternatives relevant to your research and click <b>Apply changes</b>.</li>
</ol>
<p><img src='/assets/images/faqs/similar-or-2x.png' alt='The armistice keyword filter offers ‘OR’ similar to add alternatives to the existing filter.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 314;'></p>
<p>For example, adding <i>hostilités</i> and <i>capitulation</i> this way retrieves items containing any of the three words.</p>

<p>To create a separate filter, select <b>Add similar words</b>. Enter a word, choose a language and click <b>Search</b>. Select the suggestions you want and click <b>Add to search</b>.</p>
<p><img src='/assets/images/faqs/similar-words-2x.png' alt='French suggestions for armistice with hostilités and capitulation selected and grouped with OR.' style='width: 362px; max-width: 100%; height: auto; aspect-ratio: 362 / 400;'></p>
<p>The suggestions are grouped with OR in a new filter. If you keep the original <i>armistice</i> filter, the search now requires <i>armistice</i> AND (<i>hostilités</i> OR <i>capitulation</i>).</p>

<p><b>Are similar words always synonyms?</b></p>
<p>No. Words can occur in similar contexts while having different or even opposite meanings. For example, <i>war</i> and <i>peace</i> often appear in discussions of the same historical events. Inspect the suggestions before adding them to your search.</p>

<p><b>How does this differ from Semantic search?</b></p>
<p>Word suggestions help you construct a keyword query. You decide which additional words to include.</p>
<p>Semantic search compares the meaning of your query with the content of passages in the corpus and can retrieve relevant material even when the same words are absent.</p>

<p><b>Learn more</b></p>
<ul>
  <li>Ben Schmidt. <a href='https://benschmidt.org/post/2015-10-25-Word-Embeddings/'>Word Embeddings for the Digital Humanities</a> (2015).</li>
  <li><a href='https://fasttext.cc/index.html'>fastText — Word representations</a></li>
</ul>
<p><b>Methods and research</b></p>
<p>Firth, John Rupert (1957). “A Synopsis of Linguistic Theory 1930–1955.” In <i>Studies in Linguistic Analysis</i>. Oxford, Philological Society.</p>

## What is text reuse and what can I do with it? {#text-reuse}

### Text reuse occurs when the same or similar wording appears in different documents. Impresso automatically identifies repeated passages and groups them into clusters, allowing you to investigate how texts circulated, changed and reappeared over time.

<p><b>What counts as text reuse?</b></p>
<p>Historical newspapers frequently published material that had already appeared elsewhere. Examples include news agency reports, articles from other newspapers, political speeches, official announcements, advertisements, literary works and quotations.</p>
<p>The repeated text may comprise an entire article or only a few sentences. Versions may differ because of additions, omissions, editorial changes or errors introduced during digitisation.</p>

<p><b>What are passages and clusters?</b></p>
<p>A <b>passage</b> is a section of text that shares wording with another text. A <b>cluster</b> groups passages that Impresso has identified as related through text reuse. For example, if three newspapers publish versions of a news report, Impresso may identify three passages belonging to one cluster.</p>

<p><b>What can I investigate?</b></p>
<ul>
  <li>Trace the circulation of news across newspapers and regions.</li>
  <li>Compare different versions of a report.</li>
  <li>Investigate which newspapers frequently share content.</li>
  <li>Identify recurring material in a collection and assess how much it influences your search results.</li>
</ul>

<p><b>Exploring text reuse in Impresso</b></p>
<p>Open <a href='https://impresso-project.ch/app/text-reuse'>Text Reuse</a> and enter search terms or apply filters. For example, <a href='https://impresso-project.ch/app/text-reuse?p=1&amp;sq=CgIYAgoOEAIYByABKgZncmlwcGUKEAgCEAIYByABKgZ2YWNjaW4=&amp;sort=date'>search for <i>grippe</i> while excluding <i>vaccin</i></a> to explore French reports on influenza.</p>
<p><b>Overview</b> summarises characteristics of your results, including newspapers, countries, languages, topics and named entities.</p>
<p><img src='/assets/images/faqs/reuse-overview-2x.png' alt='Overview of passages containing grippe and excluding vaccin, grouped by newspaper, country and language.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 169;'></p>
<p><b>Clusters</b> shows one result for each matching cluster. <b>Passages</b> lists individual matching passages and lets you <a href='https://impresso-project.ch/app/faq#how-to-compare-text-reuse-passages'>compare them with other passages in the same cluster</a>.</p>
<p><img src='/assets/images/faqs/reuse-passages-2x.png' alt='Passages from 1832 and 1833 with their cluster sizes, lexical overlap, time spans and comparison buttons.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 316;'></p>

<p><b>Interpreting the results</b></p>
<p>A shared passage does not establish that one newspaper copied directly from another. Both may have used a common source, such as a news agency report. The earliest occurrence in Impresso may also be later than the original publication.</p>
<p>For further reading, see Düring et al. (2023), <a href='https://doi.org/10.3389/fdata.2023.1249469'>Impresso Text Reuse at Scale</a>.</p>

## How does Impresso detect text reuse? {#how-text-reuse-applied}

### Impresso uses Passim, an open-source tool, to identify passages with similar wording across historical newspapers. Passim can detect matches despite some textual variation and OCR errors. It groups related passages into clusters.

<p><b>How does the detection work?</b></p>
<p>Comparing every passage with every other passage would be computationally expensive. Passim first identifies promising matches using short sequences of words shared between documents. It then aligns the surrounding text to determine how far each match extends.</p>

<p><b>Filtering recurring material</b></p>
<p>In the original Impresso text reuse study, a preliminary step identified material repeated within the same newspaper over a one-month period. The researchers excluded items containing this recurring material, known as <i>boilerplate</i>, to reduce repetitive matches. Examples include standardised notices and recurring announcements.</p>

<p><b>Describing clusters</b></p>
<p>Impresso adds three measures that you can use to filter results.</p>
<ul>
  <li><b>Cluster size</b> counts the passages in the cluster.</li>
  <li><b>Lexical overlap</b> indicates how much vocabulary the passages share.</li>
  <li><b>Time span</b> measures the days between the earliest and latest publication dates.</li>
</ul>

<p><b>What are the limitations?</b></p>
<p>OCR errors, spelling differences, extensive rewriting and incorrect article segmentation can prevent matches. Conversely, similar wording in unrelated documents may produce misleading matches.</p>
<p>Because Passim relies on shared wording, it is less suited to identifying translations or paraphrases that convey the same information in substantially different words.</p>
<p>Text reuse data covers a subset of the Impresso corpus. A text may have been reproduced elsewhere even if Impresso finds no match.</p>

<p><b>Further reading</b></p>
<ul>
  <li>Düring et al. (2023), <a href='https://doi.org/10.3389/fdata.2023.1249469'>Impresso Text Reuse at Scale</a>.</li>
  <li>Romanello and Hengchen, <a href='https://doi.org/10.46430/phen0092'>Detecting Text Reuse with Passim</a>.</li>
  <li><a href='https://github.com/dasmiq/passim'>Passim on GitHub</a>.</li>
</ul>

## How does Impresso identify news agencies and radio stations? {#how-detect-press-agencies}

### Impresso uses a specialised language model to identify mentions of news agencies and radio stations in historical newspaper texts. These mentions can help you investigate how information circulated between newspapers, news agencies and broadcasters.

<p><b>What does the model recognise?</b></p>
<p>The model identifies explicit references to specific organisations, including historical names and abbreviations.</p>
<ul>
  <li><b>News agencies</b> — Reuters, Havas, AFP and DPA.</li>
  <li><b>Radio stations and broadcasters</b> — the BBC, Radio Londres and Radio Moscou.</li>
</ul>
<p>A newspaper may credit an agency in a dateline, discuss its activities or list a station’s programmes. A reference to a station in a newspaper does not imply that the broadcast itself is available in Impresso.</p>

<p><b>How does the detection work?</b></p>
<p>Impresso uses a multilingual named entity recognition model trained on manually annotated historical newspaper texts. It learns to recognise names from their spelling and surrounding context and to associate different forms of a name with the same organisation.</p>

<p><b>What is the difference between mentions and distinct organisations?</b></p>
<p>Each occurrence of a recognised name counts as a mention. In the newspaper extract used in the Impresso Datalab notebook, <i>Havas</i> appears three times and <i>Reuter</i> twice. That gives <b>five mentions</b> of <b>two distinct organisations</b>, Havas and Reuters.</p>
<p>In the notebook, <code>entities</code> lists every detected mention. The <code>summary</code> list groups mentions by their standardised label and lists each organisation once.</p>

<p><b>How should I interpret these mentions?</b></p>
<p>Read the surrounding passage to see whether the newspaper credits an organisation as its source or discusses the organisation itself. A mention alone does not establish who wrote or distributed the article.</p>
<p>Newspapers may also reproduce agency reports or broadcast material without acknowledging the source. To investigate how news circulated, compare mentions with repeated passages using Impresso’s <a href='https://impresso-project.ch/app/text-reuse'>Text Reuse</a> tools.</p>

<p><b>Try it yourself</b></p>
<p>The <a href='https://github.com/impresso/impresso-datalab-notebooks/blob/main/annotate/mediaagencies_pipeline_demo.ipynb'>Impresso Datalab notebook on news agency and radio station recognition</a> shows how to apply the model to your own texts using the <a href='https://github.com/impresso/impresso-pipelines/blob/main/README_mediaagencies.md'><code>impresso-pipelines</code> Python package</a>. You can also <a href='https://colab.research.google.com/github/impresso/impresso-datalab-notebooks/blob/main/annotate/mediaagencies_pipeline_demo.ipynb'>run the notebook in Google Colab</a>.</p>
<p>The examples show you how to do the following.</p>
<ul>
  <li>Locate mentions in a text and compare them with the list of distinct organisations.</li>
  <li>Inspect confidence scores and Wikidata identifiers.</li>
  <li>Use publication dates to filter out historically implausible identifications.</li>
  <li>Process multiple documents together.</li>
</ul>

<p><b>Methods and research</b></p>
<ul>
  <li>Impresso’s <a href='https://huggingface.co/impresso-project/mmbert-impresso-mediaagencies-ner'>news agency and radio station recognition model</a> and <a href='https://huggingface.co/datasets/impresso-project/impresso-mediaagencies-ner-dataset'>annotated dataset</a>.</li>
  <li>Marxen, Lea (2023). <a href='https://infoscience.epfl.ch/handle/20.500.14299/200669'>Where Did the News Come From? Detection of News Agency Releases in Historical Newspapers.</a> Master’s dissertation.</li>
</ul>

## What is an error ID? {#error-id}

### An error ID is a unique identifier associated with a technical error in the Impresso Web App. It helps the Impresso team investigate the problem when you report it.

<p>If an error message includes an error ID, you will find it in square brackets alongside the message.</p>
<p>Click <a href='https://impresso-project.ch/app/faq#i-would-like-to-give-feedback'>Send feedback</a> and select <b>Report a Problem</b>. The form may already list the error and its ID under <b>Errors that will be reported</b>.</p>
<p>Describe what you were doing when the error occurred. If you report the problem by email, include the error ID or a screenshot of the error message, together with a link to the affected page.</p>
<p>An error ID is different from the identifier of an article or broadcast. Mistakes in a transcription, such as incorrectly recognised words, can be reported as data issues without an error ID.</p>
