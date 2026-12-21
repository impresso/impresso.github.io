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

### The Ngram Viewer shows how frequently individual words occur in the Impresso corpus over time. It displays their yearly frequency per million tokens, allowing you to compare periods with different amounts of digitised material.

<p>An <i>n-gram</i> is a sequence of one or more consecutive tokens. A unigram consists of a single token, such as <i>grippe</i>, while a bigram consists of two consecutive tokens, such as <i>grippe espagnole</i>.</p>
<p>The Impresso Ngram Viewer currently supports unigrams. You can compare up to ten unigrams at a time.</p>

<p><b>How to use the Ngram Viewer</b></p>
<ol>
  <li>Open <a href='https://impresso-project.ch/app/search/ngrams'>Ngrams</a>.</li>
  <li>Enter a word, such as <i>grippe</i>, in the <b>Enter unigram(s)</b> field and press Enter.</li>
  <li>Add further words, such as <i>influenza</i> or <i>épidémie</i>, to compare their frequencies.</li>
  <li>Use the filters on the left to restrict your analysis to particular languages, media sources or periods.</li>
</ol>
<p>Each word is represented by a separate colour in the chart.</p>
<p><img src='/assets/images/faqs/unigram-trends-2x.png' alt='Yearly mentions per million tokens for grippe, influenza and épidémie. The curve for grippe peaks in 1918.'></p>

<p><b>What is being counted?</b></p>
<p>The Ngram Viewer counts individual occurrences of a word. If an article contains the word <i>grippe</i> five times, it contributes five occurrences to the unigram count. In a regular keyword search, the same article would count as one search result.</p>

<p><b>How is the frequency calculated?</b></p>
<p>The amount of material available in Impresso varies considerably from year to year. To make frequencies comparable, the Ngram Viewer calculates the number of occurrences per million tokens (ppm).</p>
<p><b>Frequency in ppm = (number of occurrences ÷ total number of tokens) × 1,000,000</b></p>
<p>Both counts refer to the same year and the material selected by your filters.</p>
<p>For example, suppose the word <i>grippe</i> occurs as follows.</p>
<table class='table table-sm'>
  <thead><tr><th scope='col'>Year</th><th scope='col'>Count</th><th scope='col'>Tokens</th><th scope='col'>Rate</th></tr></thead>
  <tbody>
    <tr><th scope='row'>1918</th><td>500</td><td>10,000,000</td><td>50 ppm</td></tr>
    <tr><th scope='row'>1919</th><td>600</td><td>20,000,000</td><td>30 ppm</td></tr>
  </tbody>
</table>
<p>Although <i>grippe</i> occurs more often in 1919 in absolute terms, it accounts for a larger share of the text in 1918.</p>

<p><b>How should I interpret peaks?</b></p>
<p>Be particularly careful when interpreting years for which little material is available. Even a few occurrences can produce a high relative frequency.</p>
<p>For example, two occurrences in a corpus of only 2,811 tokens correspond to approximately 712 ppm. Such a peak provides little evidence on its own that the word was widely used at the time.</p>
<p>Changes in newspaper coverage, the languages represented in the corpus and text recognition quality can also influence the observed trends.</p>
<p>Use <b>See articles</b> to examine the underlying material and investigate how a word was used in context. You can also download the chart data using <b>Download data as JSON</b>.</p>

<p><b>Further reading</b></p>
<p>Schneider, G. &amp; Lauber, M. (n.d.). <a href='https://dlf.uzh.ch/openbooks/statisticsforlinguists/chapter/50/'>Statistics for Linguists: A Patient, Slow-Paced Introduction to Statistics and the Programming Language R.</a></p>

## Which filters can I use in the Ngram Viewer? {#how-search-ngrams-work-with-search-filters}

### You can use filters to select the material included in an ngram analysis. However, you cannot use an additional keyword or phrase filter to restrict the texts in which unigram occurrences are counted.

<p>The Ngram Viewer distinguishes between the words you want to count and the material in which you want to count them.</p>
<ul>
  <li><b>Enter unigram(s)</b> specifies the words whose frequencies you want to investigate.</li>
  <li><b>Search filters</b> determine which material is included in the analysis.</li>
</ul>
<p>For example, you can investigate how frequently <i>grippe</i> appeared in French-language newspapers published in Switzerland between 1910 and 1930. Enter <i>grippe</i> as your unigram and select the corresponding language, country of publication, media type and date filters.</p>
<p><img src='/assets/images/faqs/unigram-filters-2x.png' alt='Ngrams filtered to French-language newspapers published in Switzerland from 1910 to 1930.'></p>
<p>You cannot directly restrict this calculation to articles that also contain the word <i>vaccin</i>.</p>
<p>Adding <i>vaccin</i> as a second unigram displays its frequency alongside that of <i>grippe</i>. Each word is counted independently.</p>
<p>If you want to find articles containing both words, use <b>Search Text</b> and combine the two keywords with AND.</p>
<p>When you switch from a keyword search to the Ngram Viewer, Impresso warns you if an existing keyword or phrase filter cannot be applied.</p>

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

### SUM shows how many content items match your search in each year. % shows what proportion of all content items indexed in Impresso for that year match your search. Use % to compare years with different amounts of available material.

<p>In the <b>Publication Date</b> timeline in Search Text, you can switch between two ways of displaying your results.</p>
<ul>
  <li><b>SUM (absolute frequency)</b> shows the number of matching content items in each year.</li>
  <li><b>% (relative frequency)</b> shows the number of matching content items divided by the total number of content items in Impresso for that year, expressed as a percentage.</li>
</ul>
<p>Suppose you search for <i>grippe</i> and obtain the following results.</p>
<table class='table table-sm'>
  <thead><tr><th scope='col'>Year</th><th scope='col'>Matching items</th><th scope='col'>All indexed items</th><th scope='col'>Percentage</th></tr></thead>
  <tbody>
    <tr><th scope='row'>1918</th><td>200</td><td>10,000</td><td>2%</td></tr>
    <tr><th scope='row'>1919</th><td>300</td><td>30,000</td><td>1%</td></tr>
  </tbody>
</table>
<p>The SUM view shows more matching items in 1919. The % view shows that a larger proportion of the available material mentioned <i>grippe</i> in 1918.</p>
<p>The screenshots below show the two views for an actual search for <i>grippe</i> across the corpus.</p>
<p><img src='/assets/images/faqs/timeline-sum-2x.png' alt='SUM shows the number of items matching grippe each year, with a peak of 6,791 items.'></p>
<p><img src='/assets/images/faqs/timeline-percent-2x.png' alt='The same search with % selected shows the share of matching items each year, peaking at 1.5%.'></p>

<p><b>What happens when I apply filters?</b></p>
<p>Your filters determine which items count as matches. The reference total for each year remains the total number of indexed content items for that year.</p>
<p>For example, if you restrict your search to a particular newspaper, the percentage shows how much of the entire indexed corpus for that year consists of matching items from that newspaper.</p>

<p><b>How does this differ from the Ngram Viewer?</b></p>
<p>The publication date timeline counts content items. An article that mentions <i>grippe</i> five times contributes one matching item.</p>
<p>The Ngram Viewer counts individual occurrences of the word and expresses their frequency per million tokens.</p>

## What is the difference between the LINEAR and POWER scales? {#linear-vs-power-scale-year-graph}

### LINEAR displays equal differences in value as equal distances on the vertical axis. POWER makes high peaks stand out more prominently and compresses smaller values. Switching scales changes the appearance of the chart without changing the underlying data.

<p>The publication date timeline offers two vertical scales.</p>

<p><b>LINEAR</b></p>
<p>Use the linear scale when you want to compare the magnitude of differences between years.</p>
<p>For example, the increase from 100 to 200 matching items is displayed as the same vertical distance as the increase from 500 to 600 matching items.</p>
<p><img src='/assets/images/faqs/timeline-sum-2x.png' alt='LINEAR shows the peak for grippe in 1918 alongside smaller peaks in other years.'></p>

<p><b>POWER</b></p>
<p>Use the power scale when you want to identify particularly pronounced peaks.</p>
<p>Impresso uses a fourth-power transformation. This makes large values stand out more strongly, while differences between smaller values become harder to distinguish.</p>
<p><img src='/assets/images/faqs/timeline-power-2x.png' alt='POWER SCALE emphasises the same 1918 peak and compresses the smaller peaks towards the baseline.'></p>
<p>For example, if one year’s value is half the maximum value in the chart, it reaches half the chart height on a linear scale but only one-sixteenth of the chart height on the power scale.</p>

<p><b>Which scale should I use?</b></p>
<ul>
  <li>Choose <b>LINEAR</b> to compare values and assess differences between years.</li>
  <li>Choose <b>POWER SCALE</b> to identify exceptionally high peaks.</li>
  <li>Switch between both scales to see how the choice of visualisation affects your interpretation.</li>
</ul>
<p>You can use either scale with SUM or %. The choice between SUM and % determines what is measured. The choice between LINEAR and POWER determines how those values are displayed.</p>

## How can I filter results by transcript length? {#filter-range}

### Use the Transcript length filter to find shorter or longer content items. The histogram shows how many items fall within different length ranges. Move the sliders to select a range and click Apply.

<p>Transcript length is measured in tokens. For this filter, Impresso counts tokens by splitting the transcript at spaces. The resulting count gives an approximation of the number of words in the text.</p>

<p><b>How to read the histogram</b></p>
<ul>
  <li>The horizontal axis represents transcript length in tokens.</li>
  <li>Each bar represents a range of transcript lengths.</li>
  <li>The height of a bar indicates how many content items fall within that range.</li>
</ul>
<p>Move your pointer over a bar to see its length range and the number of corresponding content items.</p>
<p><img src='/assets/images/faqs/transcript-interval-2x.png' alt='The highlighted bar represents 3,404 content items with transcripts between 5,629 and 5,829 tokens long.'></p>

<p><b>How to select a length range</b></p>
<ol>
  <li>Locate <b>Transcript length</b> in the search filters.</li>
  <li>Move the left slider to set the minimum length.</li>
  <li>Move the right slider to set the maximum length.</li>
  <li>Click <b>Apply</b> to update your search results.</li>
</ol>
<p><img src='/assets/images/faqs/transcript-range-2x.png' alt='The right slider sets the maximum length to 52,721 tokens. The Apply button is below the slider.'></p>
<p>To change an existing restriction, adjust the sliders and click <b>Apply changes</b>. Select <b>Reset</b> to remove the restriction.</p>

<p><b>When is this useful?</b></p>
<p>If you are looking for extended discussions of a subject, you can exclude very short items such as brief notices. Conversely, restricting your search to shorter transcripts can help you investigate news briefs or other short forms of reporting.</p>
<p>Keep in mind that transcript length depends on the quality of text recognition and the way documents have been divided into individual content items. A short transcript may also result from incomplete text recognition or incorrect segmentation.</p>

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
