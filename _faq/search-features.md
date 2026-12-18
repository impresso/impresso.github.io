---
title: 'Search Features'
lang: en
order: 4
---

The Impresso interface offers several ways to refine a search, from **Boolean queries** and OCR quality filters to image search and n-gram trends over time.

## How do I make AND, OR and NOT queries? {#how-to-make-and-and-or-queries}

### When searching within the Impresso platform, you can refine or expand your search results by using AND, OR and NOT queries to control how multiple keywords interact within your search.

<p>By default, the keywords you enter will yield articles where those exact keywords have been detected. However, several options are available to tailor your query further:</p><ul><li><b>AND Queries (narrowing down results):</b> To find articles that contain all of the keywords you’re interested in, you can select the option to include “all of the following”. This will return results where every listed keyword appears together in the articles.</li><li><b>OR Queries (expanding results):</b> To find articles that contain at least one of several keywords, you can group those keywords using the “at least one of the following” option. This approach broadens your search to include any articles that mention any of the listed keywords.</li><li><b>NOT Queries (excluding keywords):</b> To exclude certain keywords from your search results, enter the keyword in the search box and select “NOT contains”. Group all keywords you want to exclude within the same search pill to refine your search further.</li></ul><p>Additionally, you can enhance your search by using the “find similar” feature, which suggests alternative spellings, synonyms, or frequent OCR (Optical Character Recognition) mistakes, powered by word embeddings.</p><p><b>Usage example</b> Let’s say you’re researching articles on the influenza pandemic and want to find articles that discuss the virus, vaccines, or quarantine measures.</p><ol><li><b>AND Query (narrowing down results)</b>: You want to find articles that mention both “grippe” (influenza) and “vaccin” (vaccine) in the same text. To do this, you would use an AND query by selecting “all of the following” and entering both “grippe” and “vaccin”. This will return articles where both keywords appear together, narrowing down your results to articles focused on both influenza and vaccines.</li><p><img src='/assets/images/faqs/and-query-screen.png'></p><li><b>OR Query (expanding results):</b> If you want to broaden your search to find articles that mention either “quarantaine” (quarantine) or “isolement” (isolation), you can use an OR query by selecting “at least one of the following”. This will return articles that mention either of these terms, expanding your results to include any relevant content.</li><p><img src='/assets/images/faqs/or-query-screen.png'></p><li><b>NOT Query (excluding keywords):</b> If you are interested in articles about “virus” but want to exclude content related to “épidémie” (epidemic), you can use a NOT query. This will return articles that mention “virus” but exclude any articles that also mention “épidémie”.</li><p><img src='/assets/images/faqs/not-query-screen.png'></p><li><b>Find Similar (enhancing results):</b> Let’s say you are searching for the term “virus” and want to find related terms or frequent OCR errors. Using the “find similar” feature, the system might suggest words like “virale” (viral) or “pathogène” (pathogenic), helping you expand your search to include relevant synonyms or alternative spellings.</li><p><img src='/assets/images/faqs/similar-query-screen.png'></p></ol><p>By applying these queries, you can refine your search results to better match your research focus on topics like the influenza pandemic, ensuring you capture the most relevant articles from the Impresso platform.</p><p><b>Further reading</b></p><ul><li><a href='https://doi.org/10.1080/01615440.2024.2344004'>Düring, Marten, Estelle Bunout, and Daniele Guido. “Transparent Generosity. Introducing the Impresso Interface for the Exploration of Semantically Enriched Historical Newspapers.” Historical Methods: A Journal of Quantitative and Interdisciplinary History, June 14, 2024, 35–55.</a></li></ul>

## What do ngrams show? {#what-are-ngram}

### Ngrams in the Impresso web app display the frequencies of keywords' occurrences within the Impresso collection over a timeline. This count is calculated for each year and reflects the number of times a keyword appears, without grouping these occurrences by article.

<p>The ngram viewer visualizes n consecutive tokens (e.g., unique keywords). Currently, the platform supports unigrams, which represent single words, but it will soon expand to include bigrams, representing two consecutive keywords (e.g., 'Spanish flu').</p><p>The process of generating ngrams involves several steps:<ol><li><b>Tokenization:</b> All items in the collection, such as articles, advertisements, and obituaries, are broken down into unique words (tokens).</li><li><b>Stop words removal:</b>Non-essential words like prepositions and articles (e.g., le, la, les, der, die, das) are removed to focus on meaningful keywords.</li><li><b>Normalization:</b> Our SOLR IR engine applies language-specific spelling normalizations to the words (e.g. removing diacritics “Zürich” and “Zurich” are considered the same).</li><li><b>Filtering:</b> The token count can be refined using standard search filters, such as date, language, newspaper title, topic, and person.</li></ol></p><p>Limitations: Currently, it is not possible to search for multi-word expressions such as “Spanish flu”.</p><p><b>Usage example</b> To visualize how frequently the term “Europe” appeared in historical newspapers, you can use the <a href='https://impresso-project.ch/app/search/ngrams?sq='>ngram viewer</a> to see its occurrences year by year.</p><p><img src='/assets/images/faqs/ngram-viewer-screen.png'></p><p>The graph shows a timeline of yearly unigram mentions per million tokens (ppm), which helps to track the frequency of a term over time. For instance, a spike in the graph indicates periods when the word was mentioned more frequently.</p>Since the number of tokens in the corpus varies for every year, a relative measure like mentions per million tokens (ppm) allows for meaningful comparisons across different time periods. The formula is:</p><blockquote><b>ppm=Sum_search_token / Total_sum_tokens * 1.000.000</b></blockquote><p>For example, the graph shows a notable spike where the term “Europe” reached 316.488 ppm, meaning it was mentioned 316.488 times per million tokens in that specific year. This suggests a period of increased discussion or references to Europe, likely driven by significant events or heightened public interest.</p><p>However, it’s important to note that in years where the total number of tokens in the corpus is relatively low (less than 1 million), this measure can be skewed. For instance, between January 1, 1738, and December 31, 1740, “Europe” was mentioned 2 times in 2 articles, with a total of 2,811 tokens during this period. Because the corpus size was relatively small, the proportion of mentions led to a high frequency calculation of 711.74 ppm. This spike in the graph doesn’t necessarily indicate a widespread discussion about Europe but rather reflects the lower volume of content, where a few mentions can disproportionately influence the results.</p><p><img src='/assets/images/faqs/ngrams-spike-screen.png'></p><p>It’s helpful to keep in mind that for the majority of years covered, the Impresso corpus contains millions of tokens, making smaller numbers like 2,811 very unusual. In these rare cases, the smaller dataset for certain years can lead to exaggerated spikes in frequency, which may not accurately represent the term’s prominence compared to years with more substantial content.</p><p><b>Further reading</b> For more detailed information on the processing and analysis of word unigrams, you can refer to this interactive e-book with 50 instructional videos and extensive exercises. :<ul><li><a href='https://dlf.uzh.ch/openbooks/statisticsforlinguists/chapter/50/'>Schneider, G. & Lauber, M. (n.d.). Statistics for Linguists: A Patient, Slow-Paced Introduction to Statistics and the Programming Language R.</a></li></ul></p>

<p>You can compare up to 10 unigrams at the same time.</p>

## Why are search filters limited on ngram trends? {#how-search-ngrams-work-with-search-filters}

### Currently, the ngram trends page on the Impresso platform has limited search filtering options.

<p>You can use any of the filter facets e.g. for newspapers, collections, or topics. But you cannot directly narrow down results by applying additional keyword queries to filter ngram frequencies.</p> 

<p>Ngram trends are calculated on aggregated word frequencies, which means that some advanced search filters available in other parts of the Impresso Web App are not supported on this page.</p>

## Why are search filters limited on search results? {#how-search-work-with-search-filters}

### Some search filters are only available for specific types of searches, such as image search or text reuse.

<p>If you applied filters related to Search Image or Text Reuse, they may not work in the general search results page because these filters are specific to those tools.</p>

<p>To use image-specific filters, go to the <strong>Search Images</strong> page in the Impresso Web App. These filters are only supported there.</p>

<p>To use text reuse filters, open the <strong>Text Reuse</strong> page in the Impresso Web App. Filters related to text reuse analysis are limited to this section.</p>

<p>General search results currently support only the standard search facets and filters available for content item transcript searches.</p>

## What is the difference between SUM and %? {#relative-vs-absolute-year-graph}

### <b>SUM</b> shows the total number of articles that mention your keyword for each year (absolute frequency). <b>%</b> displays the relative number of articles that mention your keyword, compared to all articles in the Impresso corpus for that year.

<p>The graph represents the number of articles, not the raw number of times the keyword appears within those articles. For example, if you search for “Einstein”, and the results show 12,681 articles, those articles may contain 18,637 individual mentions of “Einstein”, but the graph only counts the articles themselves. The highest result per year will be shown as a number above the graph.</p> 

## What is the difference between LINEAR and POWER scale? {#linear-vs-power-scale-year-graph}

### A <b>LINEAR</b> scale increases by a constant amount each step (e.g., +10 articles per year: 10, 20, 30...). A <b>POWER</b> is a scale power (“pow”) scale, similar to linear scales, except an exponential transform is applied to the input domain value before the output range value is computed.

<p>This means the number of articles per year grows much faster over time compared to linear or quartic trends.</p> 

## How can I filter results by transcript length? {#filter-range}

### Transcript length is measured by the number of tokens, which are essentially individual words or symbols in the transcript. The transcript length filter uses a histogram to display the distribution of transcripts according to their length, grouping them into intervals of similar length.

<p>The x-axis represents the number of tokens (words) in the transcript, while the y-axis indicates the number of transcripts that fall within each length range. For example, if an interval shows 700 tokens with 35 results, it means there are 35 transcripts of approximately 700 words in length.</p><p><img src='/assets/images/faqs/content-length-screen.png'></p><p>By adjusting the sliders on either side of the histogram, you can set a desired length range to filter your search results. Once you've selected the desired range, click “Apply” to narrow down your results based on transcript length. This is particularly useful when you're looking for more detailed or longer pieces, such as feature articles, or shorter pieces like news briefs.</p>

## How does image search work? {#how-does-the-image-search-work}

### You can search for images using words in their captions or find visually similar images using an example from the Impresso corpus. You can also filter images by their characteristics and publication context.

<p><b>Searching image captions</b></p>
<p>Open <a href='https://impresso-project.ch/app/search/images'>Search Images</a>, enter one or more words and press Enter. Impresso searches the captions of images detected on newspaper pages. The results summary refers to the caption as the <b>title</b>.</p>
<p>For example, search for <i>tour Eiffel</i>. The two illustrations below mention the Eiffel Tower in their shared caption, even though neither shows the tower itself. Conversely, a picture of the tower may be missing from your results if its caption is missing, uses different words or contains errors introduced by optical character recognition (OCR).</p>
<p><img src='/assets/images/faqs/image-captions-2x.png' alt='Search Images results for tour Eiffel showing two illustrations from La Dépêche and the View similar images buttons.'></p>

<p><b>Finding visually similar images</b></p>
<p>Select <b>View similar images</b> below a result. Impresso uses a machine learning model to compare the selected image with other images in the corpus. If a caption filter is still active, remove it to include images with different captions.</p>
<p>This can help you trace the circulation of a photograph or find variations of an illustration. For example, the results below show versions of the same drawing in <i>La Charente</i> and <i>La Dépêche</i>. Other results may share a similar composition without depicting the same subject or coming from the same source.</p>
<p><img src='/assets/images/faqs/image-similarity-2x.png' alt='A reference image from La Dépêche in the sidebar and a similar drawing published in La Charente six days earlier.'></p>
<p>To return to a regular image search, click the <b>×</b> next to the reference image in the sidebar.</p>

<p><b>Viewing images in context</b></p>
<p>Where available, select <b>Read content item</b> to see the image in its original newspaper context. If a result shows <b>No access</b>, your account or the access conditions of the source may prevent you from viewing the image.</p>

## Which filters are available in image search? {#why-does-the-image-search-have-limited-filters}

### You can filter images by publication date, media source, appearance on the front page and characteristics of the images themselves. Some full-text search filters do not apply to images.

<p><b>Filtering by publication context</b></p>
<p>Use <b>Publication date</b> to restrict your search to a particular period and <b>Media source</b> to select one or more newspapers. Switch on <b>Frontpage</b> to see only images published on the front page.</p>

<p><b>Filtering by image characteristics</b></p>
<p>Expand a filter with the <b>+</b> button to see its options.</p>
<ul>
  <li><b>Visual content</b> distinguishes regions classified as <i>Image</i> from those classified as <i>Not an Image</i>.</li>
  <li><b>Technique</b> distinguishes photographs from other material.</li>
  <li><b>Communication goal</b> describes the purpose of the image, such as advertising or entertainment.</li>
  <li><b>Content type</b> describes what the image shows or the form it takes. Examples include portraits, landscapes and caricatures.</li>
</ul>
<p>Impresso classifies images automatically. Classifications can be incorrect or missing.</p>
<p><img src='/assets/images/faqs/image-filters-2x.png' alt='Expanded Visual content, Technique, Communication goal and Content type filters in the image search sidebar.'></p>

<p><b>Combining filters</b></p>
<p>For example, to find front-page photographs from selected newspapers during a particular period, set the publication date and media source, switch on <b>Frontpage</b> and select <b>Photograph</b> under <b>Technique</b>.</p>
<p>Image search uses a separate index from full-text search. When you switch search views, check the sidebar for any filters that Impresso has ignored.</p>

<p><b>Sorting results</b></p>
<p>Use <b>Order By</b> to show the oldest images first (<b>Date ascending</b>) or the newest first (<b>Date descending</b>). When you search for visually similar images, Impresso displays the results by similarity.</p>

## How do I find, listen to and cite a radio broadcast? {#how-do-i-find-listen-to-and-cite-a-radio-broadcast}

### You can search radio transcripts and use the Media type filter to show only radio broadcasts. Sign in to open a broadcast. Access to the transcript and permission to play the recording may differ.

<p><b>Finding radio broadcasts</b></p>
<p>Enter a keyword in <a href='https://impresso-project.ch/app/search'>Search Text</a> and press Enter. For example, search for <i>grippe</i> to find discussions of influenza on French-language radio.</p>
<p>Expand <b>Media type</b>, tick the box next to <b>radio broadcast</b> and select <b>Apply</b>. Clicking the label itself opens a panel with more information.</p>
<p><img src='/assets/images/faqs/radio-filter-2x.png' alt='Media type filter with radio broadcast ticked and the Apply button below.'></p>
<p>Use the date and <b>Media source</b> filters to narrow the results to a particular period or programme. To see which programmes and years are available, open <a href='https://impresso-project.ch/app/sources'>Explore → Sources</a>.</p>
<p><img src='/assets/images/faqs/radio-results-2x.png' alt='Search results for grippe restricted to radio broadcasts, showing a result from Le téléphone sonne with its date, listening time and archive.'></p>

<p><b>Listening and following the transcript</b></p>
<p>Open a broadcast from the results. For example, <a href='https://impresso-project.ch/app/audio-content-item/TelSonne-1995-09-21-a-i0001'>Les ravages de la grippe et comment s’en protéger</a> is an episode of <i>Le téléphone sonne</i> broadcast on 21 September 1995 and provided by the Institut national de l’audiovisuel (INA).</p>
<p>The <b>Transcript</b> tab shows the available transcription and audio player. <b>Listening time</b> indicates the duration of the recording.</p>
<p>Select <b>Play</b> to listen to the recording. As the audio plays, the corresponding words in the transcript are highlighted automatically, allowing you to follow the spoken text.</p>
<p>Conversely, click any word in the aligned transcript to jump to the corresponding point in the recording. You can also use the playback slider to navigate through the broadcast.</p>
<p>With partial access, you may see the player and read the transcript even if you cannot play the recording.</p>

<p><b>How reliable are the transcripts?</b></p>
<p>Impresso uses automatic speech recognition (ASR) to convert speech into searchable text. Names and unfamiliar words can be misrecognised, especially when speakers overlap or the recording quality is poor. Before analysing or quoting a passage, check it against the recording whenever possible.</p>

<p><b>Citing a radio broadcast</b></p>
<p>Open the <b>Cite as</b> tab for citation details. Include the episode title, programme, broadcast date, archive and a link to the item. If you refer to a particular passage, add its timestamp. See the <a href='https://impresso-project.ch/faq/access-to-and-use-of-the-impresso-corpus/#how-can-i-cite-impresso'>guidance on citing Impresso material</a> for examples and conditions on quotations.</p>

## How do search modes work? {#how-do-search-modes-work}

### Choose the search mode that best matches how you want to explore the corpus. Switching modes changes how your query is processed without losing your active dataset filters.

Keywords performs exact text and Boolean matching against original digitized documents, making it ideal for named entities, specific phrases, or precise archival references. Semantic uses vector AI to search by concept and meaning, retrieving contextually relevant passages even when exact historical terminology varies. Prompt connects directly with the Barista Agent to let you ask complex research questions, generate query expansions, or receive guided assistance with your search criteria.
