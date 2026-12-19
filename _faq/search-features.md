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

## How do I restrict a search to a date range? {#how-do-i-restrict-a-search-to-a-date-range}

### Use the Publication date filter to limit your search to a day, a month, a year or a longer period. The timeline shows how your results are distributed over time.

<p>Click <b>Add new date filter</b> below the timeline. Select <b>Published between</b> and enter the start and end dates or choose them from the calendars. Click <b>Apply</b>.</p>
<p>For example, to study newspaper coverage of the opening months of the First World War, enter <b>1914-07-28</b> as the start date and <b>1914-12-31</b> as the end date.</p>
<p><img src='/assets/images/faqs/publication-date-2x.png' alt='Publication date timeline with Published between set to 28 July and 31 December 1914 and the Apply button below.'></p>
<p>You can change the dates later or click <b>Reset</b> in the Publication date filter to remove the date restriction.</p>
<p>Switching between <a href='https://impresso-project.ch/faq/search-features/#relative-vs-absolute-year-graph'>SUM and %</a> or between the <a href='https://impresso-project.ch/faq/search-features/#linear-vs-power-scale-year-graph'>LINEAR and POWER scales</a> changes how the timeline displays your results. It leaves your date range unchanged.</p>

## How do Media source, Provider, Media type and Source medium differ? {#how-do-media-source-provider-media-type-and-source-medium-differ}

### Use Media source to select a newspaper or radio programme and Provider to select the institution that supplied it. Media type distinguishes newspapers from radio broadcasts. Source medium tells you whether the material is preserved as print, audio or typescript.

<p>Each filter answers a different question.</p>
<ul>
  <li><b>Media source</b> — Which newspaper or radio programme published or broadcast the item? Examples include <i>Journal de Genève</i> and <i>Le téléphone sonne</i>.</li>
  <li><b>Provider</b> — Which institution supplied the material to Impresso? One example is the Institut national de l’audiovisuel (INA).</li>
  <li><b>Media type</b> — Was the item published in a newspaper or broadcast on the radio?</li>
  <li><b>Source medium</b> — Is the source a printed document, an audio recording or a typescript?</li>
</ul>
<p><img src='/assets/images/faqs/source-filters-2x.png' alt='Search filters showing Media source and Provider, with Media type expanded to show newspaper and radio broadcast and Source medium expanded to show print, audio and typescript.'></p>

<p><b>Why distinguish between Media type and Source medium?</b></p>
<p>A radio broadcast may survive as an audio recording or a written script. Select <b>audio</b> to study a presenter’s pronunciation or delivery. Select <b>typescript</b> to study how broadcasts were prepared in writing.</p>

<p><b>How can I combine these filters?</b></p>
<p>To research French radio coverage of influenza, search for <i>grippe</i> and select <b>radio broadcast</b> under <b>Media type</b>. Choose <b>INA</b> under <b>Provider</b> and <i>Le téléphone sonne</i> under <b>Media source</b>. Use <b>Source medium</b> to narrow the results further where several formats are available.</p>
<p>Learn more about <a href='https://impresso-project.ch/faq/about-the-impresso-project/#which-newspapers'>the Impresso corpus</a> and <a href='https://impresso-project.ch/faq/search-features/#how-do-i-find-listen-to-and-cite-a-radio-broadcast'>how to find, listen to and cite a radio broadcast</a>.</p>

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

### The image search feature on the Impresso platform allows users to search for images by querying their captions. This means you can find images by searching the text associated with them, such as descriptions or titles, within the collection.

<p>Note that these captions were identified during the OCR process. Again, OCR quality variabilities determine the reliability of their detection and transcription.</p><p>Additionally, the platform offers a secondary feature that enables users to search for images based on visual similarity. This capability is made possible through advanced deep learning techniques developed in collaboration with our colleague <a href='https://profile.benoitseguin.net/'>Benoit Seguin</a>. By applying these techniques to the large-scale image collection in our corpus, we generated unique visual signatures for each recognized image. These visual signatures are then used to search and retrieve similar images across the entire collection.</p><p><b>Usage example</b> To use the image search feature, navigate to the Image Search tab. You can search within the captions of detected images or pictures. When you select an image from the results, all visually similar images in the corpus will be displayed.</p><p><img src='/assets/images/faqs/image-search-screen.png'></p><p>Due to technical limitations, the image search has fewer filters than the full-text search: results can be sorted by newspaper title, publication date and whether the images appear on the front page.</p><p><b>Further reading</b> For a deeper understanding of the technology behind the image search feature, you can refer to the following resource:<ul><li><a href='https://infoscience.epfl.ch/record/261212'>Seguin, Benoit L. A. “Making Large Art Historical Photo Archives Searchable.” 2018.</a></li></ul></p>

## Why does the image search have limited filters? {#why-does-the-image-search-have-limited-filters}

### Due to technical limitations, the image search has fewer filters than the full-text search: results can be sorted by newspaper title, publication date and whether the images appear on the front page.



## How do search modes work? {#how-do-search-modes-work}

### Choose the search mode that best matches how you want to explore the corpus. Switching modes changes how your query is processed without losing your active dataset filters.

Keywords performs exact text and Boolean matching against original digitized documents, making it ideal for named entities, specific phrases, or precise archival references. Semantic uses vector AI to search by concept and meaning, retrieving contextually relevant passages even when exact historical terminology varies. Prompt connects directly with the Barista Agent to let you ask complex research questions, generate query expansions, or receive guided assistance with your search criteria.
