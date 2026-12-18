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
<p>OCR output can also include the position of words on the original page. Impresso uses this information, where available, to highlight search terms in the scanned document.</p>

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
<p>ASR converts spoken language into written text. In Impresso, it makes radio broadcasts searchable and allows you to read a transcript alongside a recording, subject to access permissions.</p>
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

<p>The OCR quality score ranges from 0 to 1. A higher score indicates that a larger proportion of the distinct word forms assessed appear in the reference vocabulary. See <a href='https://impresso-project.ch/faq/data-processing-and-text-analysis/#What-OCR'>How does Impresso estimate OCR quality?</a> for a worked example.</p>

<p><b>How to use the filter</b></p>
<ol>
  <li>Locate <b>OCR quality</b> in the search filters.</li>
  <li>Move the sliders to select the desired range.</li>
  <li>Click <b>Apply</b> to update your results.</li>
</ol>
<p>For example, to focus on relatively readable material, move the left slider to 80 and leave the right slider at its maximum. The selected range appears as <b>OCR quality [0.8 to 1]</b> after you apply the filter.</p>
<p><img src='/assets/images/faqs/ocr-filter-2x.png' alt='OCR quality histogram with the lower slider at 80, corresponding to a minimum score of 0.8.'></p>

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
<p><img src='/assets/images/faqs/ocr-quality.png' alt='Scanned German poem beginning “Zum Abschied hat das alte Jahr” in D’Wäschfra.'></p>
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
<p><img src='/assets/images/faqs/obituary1-screen.png' alt='German death notice with a dark border and the name Michel Mayrisch in large Fraktur type.'></p>
<p>Obituary in <a href='https://impresso-project.ch/app/issue/lunion-1867-02-28-a/view?p=4&amp;articleId=i0034'><i>L’Union</i>, 28 February 1867, p. 4</a>. Accessed 22 April 2025.</p>
<p><img src='/assets/images/faqs/obituary2-screen.png' alt='French death notice for Victor Prost with his name centred in large type inside a black border.'></p>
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

## What is named entity processing? {#what-is-nep}

### Named entity processing automatically identifies names in texts, classifies them as people, locations or organisations, and, where possible, links them to the particular people, places or organisations they refer to.

<p><b>Recognising names</b></p>
<p>Named entity recognition (NER) identifies passages in a text that contain names. Consider this example.</p>
<blockquote><p>Marie Curie visited the University of Zurich.</p></blockquote>
<p>The system may identify <i>Marie Curie</i> and <i>University of Zurich</i> as named entity mentions.</p>

<p><b>Classifying names</b></p>
<p>The system assigns a category to each detected mention. Here are examples of three categories.</p>
<ul>
  <li><b>Person</b> — Marie Curie</li>
  <li><b>Location</b> — Zurich</li>
  <li><b>Organisation</b> — University of Zurich</li>
</ul>
<p>The same name can have different meanings in different contexts. For example, <i>Washington</i> may refer to a person, a city or a state.</p>

<p><b>Linking names to entities</b></p>
<p>Named entity linking attempts to determine which particular person, place or organisation a mention refers to.</p>
<p>For example, the names <i>Zürich</i>, <i>Zurich</i> and <i>Zurigo</i> may all refer to the same Swiss city. Linking these mentions to a common identifier can help researchers find references across languages and spelling variants.</p>
<p>Where available, links to external knowledge bases such as Wikidata provide additional information about the identified entity.</p>

<p><b>Why is this useful?</b></p>
<p>You can use <a href='https://impresso-project.ch/faq/data-processing-and-text-analysis/#what-do-person-location-and-organisation-filters-match'>named entity filters</a> to refine searches and investigate relationships between people, places and organisations.</p>
<p>Recognition and linking are automated processes. Some names may be missed, incorrectly classified or linked to the wrong entity.</p>

<p><b>Learn more</b></p>
<ul>
  <li><a href='https://impresso-project.ch/news/nlp/documentation/2018/06/12/tradingzone-ner.html'>Impresso blog post: Named entity processing in a nutshell.</a></li>
  <li><a href='https://github.com/Impresso/named-entity-tutorial-dh2019'>Impresso. Named Entity Tutorial for Digital Humanities 2019.</a></li>
</ul>
<p><b>Methods and research</b></p>
<ul>
  <li><a href='https://doi.org/10.1075/li.30.1.03nad'>Nadeau, David, and Satoshi Sekine. A survey of named entity recognition and classification. Lingvisticae Investigationes, 2007.</a></li>
  <li><a href='https://hal.science/hal-01359440'>Nouvel, Damien, Maud Ehrmann, and Sophie Rosset. Named Entities for Computational Linguistics. Wiley, 2016.</a></li>
  <li><a href='https://tel.archives-ouvertes.fr/tel-01639190'>Ehrmann, Maud. Les Entités Nommées, de la linguistique au TAL : Statut théorique et méthodes de désambiguïsation. Informatique et langage [cs.CL], Paris Diderot University, 2008.</a></li>
</ul>

## What do the Person, Location and Organisation filters match? {#what-do-person-location-and-organisation-filters-match}

### These filters let you find content items in which Impresso has automatically identified particular people, places or organisations. A matching item may mention an entity only briefly, even when its main subject is something else.

<p>In <a href='https://impresso-project.ch/app/search'>Search Text</a>, expand a filter to see the names available for your current search.</p>
<p><img src='/assets/images/faqs/entity-filters-2x.png' alt='Person, Location and Organisation in the search sidebar, each with a plus button to expand the list.'></p>

<p><b>Person</b></p>
<p>Use <b>Person</b> to find references to individuals, such as Albert Einstein or Marie Curie. An article mentioning Einstein in a discussion of scientific developments may appear alongside articles devoted entirely to his life and work.</p>

<p><b>Location</b></p>
<p>Use <b>Location</b> to find references to geographical places, such as Zurich or New York.</p>
<p>A newspaper published in Luxembourg may mention Zurich. To restrict your search by where a newspaper was published, use <b>Country of publication</b>. To select a particular newspaper, use <b>Media source</b>.</p>

<p><b>Organisation</b></p>
<p>Use <b>Organisation</b> to find references to institutions, associations, companies and other organisations, such as the International Olympic Committee.</p>

<p><b>How does this differ from a keyword search?</b></p>
<p>A keyword search looks for matching text in the transcript. An entity filter uses the information produced by automated named entity processing.</p>
<p>For example, a keyword search for <i>Washington</i> can retrieve different uses of that name. An entity filter can help you focus on a particular interpretation where the system has successfully identified it.</p>
<p>For a more comprehensive search, compare the results of entity filtering with keyword searches for alternative names, spellings and abbreviations.</p>

## Why are there errors in transcripts and named entities? {#i-have-noticed-mistakes}

### Transcription and named entity processing are automated. Errors can occur when recognising text or speech, identifying names, assigning categories or linking names to particular entities. Compare the result with the original source whenever possible.

<p><b>Errors in transcripts</b></p>
<p>Newspaper scans may contain damaged characters, faded print, unusual typefaces or complicated layouts. These can lead to missing words, incorrect characters or text appearing in the wrong order.</p>
<p>In radio recordings, background noise, overlapping speech and unfamiliar names can lead to transcription errors.</p>

<p><b>Errors in named entities</b></p>
<p>Even when the transcript is correct, the system may make several kinds of mistakes.</p>
<ul>
  <li>Fail to detect a name.</li>
  <li>Identify an ordinary word as a name.</li>
  <li>Assign a name to the wrong category.</li>
  <li>Link a name to the wrong person, place or organisation.</li>
</ul>
<p>For example, an OCR error in a surname may prevent the system from recognising a person. Alternatively, a correctly transcribed place name may be linked to another location with the same name.</p>

<p><b>What can I do?</b></p>
<ul>
  <li>Compare the transcript with the original scan or recording where available.</li>
  <li>Check the context in which a name appears.</li>
  <li>Try alternative spellings and compare entity filters with keyword searches.</li>
  <li>Inspect several examples before drawing conclusions from automatically generated statistics.</li>
</ul>
<p>To report a problem, use <b>Send feedback</b> and include a link to the affected item, a description of the error and, where possible, the expected reading or identification.</p>

## What is topic modelling? {#what-is-topic-modeling}

### Topic modelling is a statistical method that identifies groups of words that frequently occur together in a collection of texts. These groups, called topics, can help reveal recurring themes, subjects and types of content.

<p>For example, a topic containing the words <i>school</i>, <i>teacher</i>, <i>pupil</i>, <i>examination</i> and <i>university</i> may reflect discussions about education.</p>
<p>A topic containing <i>price</i>, <i>market</i>, <i>wheat</i>, <i>flour</i> and <i>trade</i> may reflect agricultural markets or commodity prices.</p>
<p>Researchers do not need to define all these categories in advance. The model learns patterns of word use from the texts.</p>

<p><b>Can a document have several topics?</b></p>
<p>Yes. An article about the construction of a new school might combine topics associated with education, municipal politics and public expenditure.</p>
<p>The model estimates the relative contribution of different topics to each document. This allows an item to be associated with several topics to different degrees.</p>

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
  <li><a href='https://www.c2dh.uni.lu/thinkering/nibbling-text-identifying-discourses-europe-large-collection-historical-newspapers-using'>Nibbling at Text: Identifying Discourses on Europe in Historical Newspapers Using Topic Modeling.</a></li>
</ul>

## How was topic modelling applied to the Impresso corpus? {#how-topic}

### Impresso uses separate topic models for English, French, German and Luxembourgish. Each model contains 100 topics learned from historical newspaper texts. Impresso applies these models to individual content items to support exploration and filtering.

<p><b>How were the models trained?</b></p>
<p>Impresso uses Latent Dirichlet Allocation (LDA), a statistical topic modelling method implemented in the <a href='https://mimno.github.io/Mallet/index'>MALLET</a> software package. The following steps describe the version 3.0 models in the <a href='https://impresso-project.ch/app/topics'>Topics explorer</a>.</p>
<ol>
  <li><b>Language identification.</b> The language of a text determines which language-specific processing to apply.</li>
  <li><b>Linguistic analysis.</b> Words are analysed to identify their grammatical category and base form.</li>
  <li><b>Vocabulary preparation.</b> Nouns and proper nouns are selected, and word forms are normalised to make recurring patterns easier to identify.</li>
  <li><b>Sampling.</b> Training material is sampled across newspaper titles and decades to represent different parts of the corpus.</li>
  <li><b>Model training.</b> MALLET estimates which words tend to occur together and how strongly they are associated with each topic.</li>
  <li><b>Topic inference.</b> The trained models are applied to individual texts to estimate their topic distributions.</li>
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
<p>For historical background, see Impresso’s <a href='https://impresso-project.ch/documentation/nlp/2018/09/07/tradingzone-tm.html'>2018 introduction to topic modelling on historical newspapers</a>.</p>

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
<p>The French topic <a href='https://impresso-project.ch/app/topics/tm-fr-all-v3.0_tp87_fr/metadata'>Education and schools</a> includes the following characteristic words.</p>
<p><i>ecole · professeur · eleve · examen · universite</i></p>
<p>These words suggest a connection with schools, teachers, pupils, examinations and universities.</p>
<p><img src='/assets/images/faqs/topic-education-2x.png' alt='Metadata for the French topic Education and schools. The word ecole has a weight of 6.71% and cours has a weight of 3.27%.'></p>
<p>A higher weight means the model assigns a greater probability to that word within the topic. Some words appear without accents or in their base form because of the linguistic preprocessing used for topic modelling.</p>

<p><b>How can topics improve my search?</b></p>
<p>Suppose you are researching the history of education. A keyword search for <i>école</i> retrieves texts containing that word. The education topic can help you discover related material that uses other vocabulary.</p>
<p>You can also combine a topic with a keyword, date range or media source to investigate a more specific question.</p>

<p><b>How reliable are topic labels?</b></p>
<p>Topic labels provide a convenient interpretation of the characteristic words. Individual documents may cover several subjects, and the same topic can appear in different historical contexts.</p>
<p>Some topics reflect features of the digitised material itself. For example, the French topic <a href='https://impresso-project.ch/app/topics/tm-fr-all-v3.0_tp09_fr/metadata'>OCR measurement fragments</a> contains recurring word fragments associated with recognition noise.</p>
<p>Always examine a sample of the underlying documents before interpreting a topic as evidence of a historical phenomenon.</p>

## What are 'word embeddings,' and how do they enhance searches? {#how-are-word-embeddings-generated}

### Word embeddings are a data-driven technique used to represent words as dense vectors—essentially sequences of real numbers—generated by neural networks trained on large text corpora, such as the Impresso collection. The core principle behind word embeddings is distributionalism, which posits that “you shall know a word by the company it keeps” (Firth, 1957). In other words, words that frequently appear in similar contexts will have similar meanings.

<p>In practice, word embeddings connect words based on semantic, syntactic and morphological patterns. It also deals with common OCR (Optical Character Recognition) errors. For instance:</p><ul><li><b>Semantically related words:</b> armistice, hostilités, capitulation, co-belligérance.</li><li><b>Syntactic and morphological variants:</b> gedenken, gedacht and angedenken, which are variations of the same root word.</li><li><b>OCR errors:</b> “Eidgenoffenschast” might be a misrecognition of “Eidgenossenschaft”, a common issue in historical text digitization.</li></ul><p>Using word embeddings, you can improve your search queries by discovering synonyms or semantic related words, word variants, and frequent OCR errors that might affect your search results. By incorporating these into your query, you can capture a broader range of relevant documents. For example, if you notice OCR errors—such as the word “Eidgenoffenschast” appearing frequently instead of “Eidgenossenschaft”—word embeddings can help you identify these variations. You can then modify your search to include both the correct term and its common OCR variants, ensuring a more comprehensive retrieval of relevant documents.</p><p><b>Usage example</b> Let’s say you’re researching World War I and searching for documents related to “armistice”. Word embeddings can suggest related terms like “capitulation” or “hostilités”, allowing you to expand your query to include documents discussing similar concepts, even if the exact word “armistice” is not mentioned.To do this, there are two ways, as shown in the screenshots below:</p><p><img src='/assets/images/faqs/embeddings-screen.png'>  <img src='/assets/images/faqs/embeddings2-screen.png'></p><p><b>Further reading</b> For more in-depth resources on word embeddings and their application in text analysis, you can explore the following materials:<ul><li>Firth, John Rupert. 1957. A synopsis of linguistic theory 1930-1955. In Special Volume of the Philological Society. Oxford: Oxford University Press.</li><li><a href='https://fasttext.cc/index.html'>'FastText - Word Representations' </a>.</li><li><a href='http://bookworm.benschmidt.org/posts/2015-10-25-Word-Embeddings.html'>Ben Schmidt. 'Vector Space Models for the Digital Humanities.'</a></li></ul></p>

## What is text reuse and what can I do with it? {#text-reuse}

### Text reuse detection refers to the automated identification of repeated text passages within a corpus, such as copies of the same article published across different newspapers.

<p>Newspaper collections often contain multiple instances of the same article, either identical or slightly modified (e.g., advertisements, event listings, news articles). Text reuse detection helps identify these duplicates and organize them into clusters of related text passages. These clusters can vary in nature:</p><ul><li>They may group together articles which contain identical or very similar text segments. Differences can be caused by OCR errors or slight variations, such as edits by journalists.</li><li>They may include portions of text following similar templates, such as horoscopes, advertisements, or syndicated columns.</li></ul><p><b>Why did we apply text reuse to the Impresso collection?</b> Applying text reuse detection to the Impresso collection provides several benefits:</p><ol><li>Identifying and filtering out duplicate documents before further analysis (e.g., topic modeling).</li><li>Studying the virality and spread of news across different regions.</li><li>Understanding the flow of information, both nationally and internationally.</li><li>Allowing users to discover which parts of their collections are subject to text reuse (e.g., famous speeches or national constitutions).</li></ol><p><b>Text reuse view:</b> The <a href='https://impresso-project.ch/app/text-reuse'>text reuse interface</a> consists of a search and filter pane on the left and three main tabs in the center. Here's an overview of the different tabs:</p><ol><li><b>Overview tab:</b> This tab provides a high-level view of the search or filtering results. It displays the distribution of semantic enrichments (such as topics, languages, and named entities) and metadata.</li><p><img src='/assets/images/faqs/TR-overview-screen.png'></p><li><b>Statistics tab:</b> The Statistics tab visualizes various text reuse metrics, such as passage counts over time, cluster sizes, and lexical overlap between newspapers. This distant reading tool provides line charts and matrix views, allowing users to explore trends across different time periods, newspapers, or other dimensions.</li><p><img src='/assets/images/faqs/TR-statistics-screen.png'></p><li><b>Passages tab:</b> The Passages tab supports close reading by listing all text reuse clusters related to the query. You can sort passages by criteria such as date, lexical overlap, cluster size, or time span. You can also compare different passages side by side, with differences highlighted, to analyze how they have been modified over time (e.g., editorial changes or OCR errors). This tab is ideal if you want to explore individual examples of text reuse in detail.<p><img src='/assets/images/faqs/TR-passages-screen.png'></p></li></ol><p><b>Further reading</b> For more details on the Impresso’s text reuse interface, please refer to the following paper:</p><ul><li><a href='https://www.frontiersin.org/articles/10.3389/fdata.2023.1249469'>Düring, Marten, et al. Impresso text reuse at Scale. An Interface for the Exploration of text reuse Data in Semantically Enriched Historical Newspapers. Frontiers in Big Data 6 (2023).</a></li></ul> 

## How did you detect text reuse? {#how-text-reuse-applied}

### For text reuse detection in the Impresso collection, we used the open-source software <a href='https://github.com/dasmiq/passim'>passim</a> to detect and analyze repeated content across the corpus.

<p>This was done in two main steps:</p><ol><li>Boilerplate Detection: First, passim was used to detect boilerplate content, which refers to repetitive text within the same newspaper (e.g., repeated phrases or template sections over a month). Boilerplate content was filtered out to reduce noise and ensure a more accurate identification of actual text reuse across different newspapers.</li><li>Text reuse Detection: After removing the boilerplate text, the entire corpus—comprising 134 newspapers—was processed, resulting in approximately 8 million text reuse clusters and 22 million passages. Each cluster represents instances of text reuse across different publications.</li></ol><p>Once passim detected the text reuse clusters, we further enriched the data by adding the following key information for each cluster:<ul><li><b>Size:</b> The number of passages included in a cluster.</li><li><b>Lexical overlap:</b> The percentage of unique tokens (words) shared between the passages, with the text normalized (lowercased and punctuation removed).</li><li><b>Time span:</b> The time window covered by the documents in the cluster, measured in days. This is the difference between the publication date of the oldest and the most recent content in the cluster.</li></ul></p><p>These enriched details can be used as filters when exploring the text reuse clusters on the Impresso platform, providing users with additional insights into the scope and characteristics of reused content. You can browse the clusters at <a href='https://impresso-project.ch/app/text-reuse/clusters?p=1&sq='>text reuse clusters page</a>.</p><p><b>Further reading</b> For more information on text reuse and the tools used in its detection, explore the following resources.<ul><li><a href='https://www.frontiersin.org/articles/10.3389/fdata.2023.1249469'>Düring, Marten, et al. Impresso text reuse at Scale. An Interface for the Exploration of text reuse Data in Semantically Enriched Historical Newspapers. Frontiers in Big Data 6 (2023).</a></li><li><a href='https://doi.org/10.46430/phen0092'>Romanello, Matteo, and Simon Hengchen. Detecting text reuse with passim. The Programming Historian, 2020.</a></li><li><a href='https://github.com/dasmiq/passim'>Passim GitHub Repository. </a></li></ul></p>

## How did you detect press agencies? {#how-detect-press-agencies}

### We offer a multilingual named entity recognition (NER) model (see also the FAQ entry “What is named entity processing?”) fine-tuned to identify news agency mentions in historical newspaper articles. The model was trained on training data from Switzerland and Luxembourg (1840-2000) and is therefore optimised to detect press agencies commonly mentioned in them but not necessarily other agencies. The model was trained on manually annotated data and is especially effective for detecting explicit agency attributions that appear in structured formats commonly found in historical newspapers.

<p>Agency mentions are typically found at the start or end of articles—e.g., <i>“ATS-REUTERS, Genève, mardi —”</i> or <i>“BERLIN, 10 mars (DPA) –”</i> —or within parenthetical or attributed clauses like <i>“La dépêche vient de (Reuter)”</i> or <i>“Selon l’A.F.P., le conflit s’aggrave…”</i>. In some cases, a stylistic break following the dateline also signals the presence of a news agency, as in <i>“LONDRES, 2. — Agence — Les Anglais…”</i>. The model performs best with these patterns, as they were most prevalent in the training data.</p><p>Mentions embedded in narrative prose or without typographic cues, such as <i>“Reuters reports from Calcutta that the earthquake threatened part of eastern India...”</i>, are harder to detect reliably. In such cases, the absence of formatting or clear attribution markers reduces accuracy.</p><p>To ensure better detection, we recommend using texts where agency names appear clearly and in structurally typical locations, particularly at the beginning of articles. Acronyms such as AFP, SDA, or DPA are especially helpful, while narrative or literary texts tend to be more ambiguous. For annotation guidelines and examples, see Marxen (2023).</p><p>The model builds on <i>`dbmdz/bert-base-historic-multilingual-cased`</i> and was fine-tuned for token classification using Hugging Face’s pipeline interface. It uses BIO tagging to classify tokens as agency-related (e.g., B-Reuters) or not, and can recognize both standard and historical variants of agency names, including forms like <i>“dépêche Belga”</i>, <i>“A.F.P.”</i>, generic terms such as <i>“ag”</i>, and personal bylines labeled as <i>“articleauthor”</i></p><p>A demo app is available via <a href='https://huggingface.co/spaces'>Hugging Face Spaces</a>, and a companion <a href='https://impresso-project.ch/datalab/notebooks/newsagency-processing-with-impresso-hf/'>Impresso Datalab notebook</a> allows you to load the model, apply it to your own data, and inspect the outputs in more detail.</p><p><b>Further reading</b></p><ul><li><a href='https://infoscience.epfl.ch/handle/20.500.14299/200669'>Marxen, Lea. Where Did the News Come From? Detection of News Agency Releases in Historical Newspapers (2023).Master Dissertation.</a></li></ul>

## What is an error ID? {#error-id}

### The error ID is a unique identifier for each error in the impresso corpus.

The error ID is a unique identifier for each error in the impresso corpus. It is used to track the error and to provide feedback to the Impresso team. If you encounter an error, please report it to us quoting the error ID or taking a screenshot of the page where the error occurred.
