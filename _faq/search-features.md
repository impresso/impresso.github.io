---
title: 'Search Features'
lang: en
order: 4
---

The Impresso interface offers several ways to refine a search, from **Boolean queries** and OCR quality filters to image search and n-gram trends over time.

## How do I make AND, OR and NOT queries? {#how-to-make-and-and-or-queries}

### Use AND to find items containing all your keywords, OR to find items containing at least one of them, and NOT to exclude items containing a particular keyword. You can combine these conditions using the keyword filters.

<p>Suppose you are researching influenza and vaccination in French-language newspapers. Select <b>Keywords</b> in <a href='https://impresso-project.ch/app/search'>Search</a> and try the following examples.</p>

<p><b>AND — Find items containing both keywords</b></p>
<ol>
  <li>Enter <i>grippe</i> and press Enter.</li>
  <li>Enter <i>vaccin</i> and press Enter.</li>
</ol>
<p>You now have two separate keyword filters. Impresso automatically combines them with AND. Both words must occur in the same item, but they do not need to appear next to each other.</p>
<p><b>Result</b> — <i>grippe</i> AND <i>vaccin</i></p>
<p><img src='/assets/images/faqs/and-search-2x.png' alt='Separate keyword filters for grippe and vaccin in Search Text.'></p>

<p><b>OR — Find items containing either keyword</b></p>
<ol>
  <li>Start a new search for <i>grippe</i>.</li>
  <li>Click the <i>grippe</i> filter and select <b>‘OR’ …</b>.</li>
  <li>Enter <i>vaccin</i> and select <b>Apply changes</b>.</li>
</ol>
<p>Impresso returns items containing <i>grippe</i>, <i>vaccin</i> or both. The two keywords are grouped in a single filter.</p>
<p><b>Result</b> — <i>grippe</i> OR <i>vaccin</i></p>
<p><img src='/assets/images/faqs/or-search-2x.png' alt='The grippe filter with vaccin added as an alternative, ready to apply.'></p>

<p><b>NOT — Exclude items containing a keyword</b></p>
<ol>
  <li>Enter <i>grippe</i> and <i>vaccin</i> as two separate keyword filters, as in the AND example.</li>
  <li>Click the <i>vaccin</i> filter and select <b>NOT contains</b>.</li>
  <li>Select <b>Apply changes</b>.</li>
</ol>
<p>Impresso returns items containing <i>grippe</i> but excludes those that also contain <i>vaccin</i>.</p>
<p><b>Result</b> — <i>grippe</i> AND NOT <i>vaccin</i></p>
<p><img src='/assets/images/faqs/not-search-2x.png' alt='The vaccin filter with NOT contains selected above the Apply changes button.'></p>

<p><b>Combining conditions</b></p>
<p>You can combine these strategies. For example, to find discussions of influenza or epidemics that also mention vaccination, group <i>grippe</i> and <i>épidémie</i> in one filter using OR, then add <i>vaccin</i> as a separate filter.</p>
<p><b>Result</b> — (<i>grippe</i> OR <i>épidémie</i>) AND <i>vaccin</i></p>
<p><img src='/assets/images/faqs/combined-search-2x.png' alt='One filter groups grippe OR épidémie. A second filter requires vaccin.'></p>

<p>If your search returns too few results, try removing a filter or adding alternative spellings with OR. Historical spelling variations and text recognition errors can affect keyword searches.</p>

## Why does my search return no results? {#why-does-my-search-return-no-results}

### A search may return no results because your filters are too restrictive, the material is missing from the corpus, or the words you are looking for were written or recognised differently. Start with a simpler query and add filters gradually.

<p>Try the following steps.</p>
<ul>
  <li><b>Check your filters.</b> Remove filters one at a time to identify which condition excludes the results you expected.</li>
  <li><b>Try alternative spellings.</b> Historical names, place names and other words may have changed over time. Use OR to include different variants.</li>
  <li><b>Try a shorter search.</b> A distinctive word may be easier to find than a complete phrase, especially when the digitised text contains recognition errors.</li>
  <li><b>Consider other languages.</b> The same event may have been described using different terms in different languages.</li>
  <li><b>Check the available sources.</b> Open <a href='https://impresso-project.ch/app/sources'>Sources</a> to verify that the publication and period you are interested in are covered.</li>
</ul>
<p>If you know the publication and date of a particular article, try browsing the corresponding issue directly. A scanned page may be available even if its text cannot be found through a keyword search.</p>

## What do ngrams show? {#what-are-ngram}

### Ngrams in the Impresso web app display the frequencies of keywords' occurrences within the Impresso collection over a timeline. This count is calculated for each year and reflects the number of times a keyword appears, without grouping these occurrences by article.

<p>The ngram viewer visualizes n consecutive tokens (e.g., unique keywords). Currently, the platform supports unigrams, which represent single words, but it will soon expand to include bigrams, representing two consecutive keywords (e.g., 'Spanish flu').</p><p>The process of generating ngrams involves several steps:<ol><li><b>Tokenization:</b> All items in the collection, such as articles, advertisements, and obituaries, are broken down into unique words (tokens).</li><li><b>Stop words removal:</b>Non-essential words like prepositions and articles (e.g., le, la, les, der, die, das) are removed to focus on meaningful keywords.</li><li><b>Normalization:</b> Our SOLR IR engine applies language-specific spelling normalizations to the words (e.g. removing diacritics “Zürich” and “Zurich” are considered the same).</li><li><b>Filtering:</b> The token count can be refined using standard search filters, such as date, language, newspaper title, topic, and person.</li></ol></p><p>Limitations: Currently, it is not possible to search for multi-word expressions such as “Spanish flu”.</p><p><b>Usage example</b> To visualize how frequently the term “Europe” appeared in historical newspapers, you can use the <a href='https://impresso-project.ch/app/search/ngrams?sq='>ngram viewer</a> to see its occurrences year by year.</p><p><img src='/assets/images/faqs/ngram-viewer-screen.png'></p><p>The graph shows a timeline of yearly unigram mentions per million tokens (ppm), which helps to track the frequency of a term over time. For instance, a spike in the graph indicates periods when the word was mentioned more frequently.</p>Since the number of tokens in the corpus varies for every year, a relative measure like mentions per million tokens (ppm) allows for meaningful comparisons across different time periods. The formula is:</p><blockquote><b>ppm=Sum_search_token / Total_sum_tokens * 1.000.000</b></blockquote><p>For example, the graph shows a notable spike where the term “Europe” reached 316.488 ppm, meaning it was mentioned 316.488 times per million tokens in that specific year. This suggests a period of increased discussion or references to Europe, likely driven by significant events or heightened public interest.</p><p>However, it’s important to note that in years where the total number of tokens in the corpus is relatively low (less than 1 million), this measure can be skewed. For instance, between January 1, 1738, and December 31, 1740, “Europe” was mentioned 2 times in 2 articles, with a total of 2,811 tokens during this period. Because the corpus size was relatively small, the proportion of mentions led to a high frequency calculation of 711.74 ppm. This spike in the graph doesn’t necessarily indicate a widespread discussion about Europe but rather reflects the lower volume of content, where a few mentions can disproportionately influence the results.</p><p><img src='/assets/images/faqs/ngrams-spike-screen.png'></p><p>It’s helpful to keep in mind that for the majority of years covered, the Impresso corpus contains millions of tokens, making smaller numbers like 2,811 very unusual. In these rare cases, the smaller dataset for certain years can lead to exaggerated spikes in frequency, which may not accurately represent the term’s prominence compared to years with more substantial content.</p><p><b>Further reading</b> For more detailed information on the processing and analysis of word unigrams, you can refer to this interactive e-book with 50 instructional videos and extensive exercises. :<ul><li><a href='https://dlf.uzh.ch/openbooks/statisticsforlinguists/chapter/50/'>Schneider, G. & Lauber, M. (n.d.). Statistics for Linguists: A Patient, Slow-Paced Introduction to Statistics and the Programming Language R.</a></li></ul></p>

<p>You can compare up to 10 unigrams at the same time.</p>

## Why are search filters limited on ngram trends? {#how-search-ngrams-work-with-search-filters}

### Currently, the ngram trends page on the Impresso platform has limited search filtering options.

<p>You can use any of the filter facets e.g. for newspapers, collections, or topics. But you cannot directly narrow down results by applying additional keyword queries to filter ngram frequencies.</p> 

<p>Ngram trends are calculated on aggregated word frequencies, which means that some advanced search filters available in other parts of the Impresso Web App are not supported on this page.</p>

## Why are some of my search filters ignored? {#how-search-work-with-search-filters}

### Some filters are specific to particular search tools. When you switch between tools, Impresso may ignore filters that the current tool does not support. Ignored filters do not restrict your search results.

<p>Different search tools work with different types of data. For example, image search lets you filter images by their visual characteristics, while text reuse analysis lets you filter groups of matching passages by their size or similarity.</p>
<p>When you switch to another search tool, you may see a warning that some filters have been ignored. To see which filters were ignored, follow these steps.</p>
<ol>
  <li>Click the information icon next to the warning.</li>
  <li>Expand <b>Details</b> to see the list of ignored filters.</li>
</ol>
<p>If a filter is essential to your research, return to the search tool that supports it. Otherwise, you can remove it and continue working with the remaining filters.</p>
<p>Keep this in mind when comparing result counts across different search tools. The same set of visible filters may produce different results because only the supported filters are applied.</p>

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

### Use Keywords to search for particular words or phrases, Semantic to find passages with similar meanings, and Prompt to get help formulating your search. You can use Keywords without an account. Semantic and Prompt require you to sign in.

<p><b>Keywords</b></p>
<p>Use <b>Keywords</b> when you know which words or phrases you want to find. You can combine keywords using AND, OR and NOT and narrow your results with filters.</p>
<p>For example, search for <i>grippe espagnole</i> to investigate how French-language newspapers referred to the Spanish flu.</p>
<p>Keyword searches rely on the machine-readable text of newspapers and radio transcripts. Historical spelling variations, optical character recognition (OCR) errors and automatic speech recognition (ASR) errors can prevent you from finding relevant items.</p>

<p><b>Semantic</b></p>
<p>Use <b>Semantic</b> when you are interested in a concept or idea that may be expressed in different words.</p>
<p>For example, you could search for <i>measures taken to prevent the spread of infectious diseases</i> to explore passages discussing quarantine, school closures or other public health measures.</p>
<p>Semantic search uses computational models to identify similarities in meaning between your query and passages in the corpus. Relevant passages may contain none of the exact words in your query. Conversely, some results may be only loosely related to your research question.</p>

<p><b>Prompt</b></p>
<p>Use <b>Prompt</b> when you would like help developing a search strategy. You can describe your research interests in everyday language and ask Impresso’s AI assistant, Barista, to suggest search terms or help refine your query.</p>
<p>For example, you could ask Barista the following question.</p>
<blockquote><p>Which French and German search terms could I use to investigate public reactions to the Spanish flu in Switzerland between 1918 and 1920?</p></blockquote>
<p>Review the suggested terms and filters before using them. AI-generated suggestions can contain errors or overlook historical terminology.</p>
<p>Prompt is available when the Barista service is enabled.</p>

<p><b>Switching between search modes</b></p>
<p>Select a different mode above the search field to change how you enter your next query. Switching modes alone does not clear your existing keyword filters. Check the active filters when starting a new search, as they may affect your results.</p>
