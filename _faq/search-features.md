---
title: 'Search Features'
lang: en
order: 4
---

Learn how to search historical newspapers and radio transcripts, combine keywords and filters, find images and compare word frequencies over time. This section also explains the different search modes and how to troubleshoot unexpected results.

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
<p><img src='/assets/images/faqs/and-search-2x.png' alt='Separate keyword filters for grippe and vaccin in Search Text.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 204;'></p>

<p><b>OR — Find items containing either keyword</b></p>
<ol>
  <li>Start a new search for <i>grippe</i>.</li>
  <li>Click the <i>grippe</i> filter and select <b>‘OR’ …</b>.</li>
  <li>Enter <i>vaccin</i> and select <b>Apply changes</b>.</li>
</ol>
<p>Impresso returns items containing <i>grippe</i>, <i>vaccin</i> or both. The two keywords are grouped in a single filter.</p>
<p><b>Result</b> — <i>grippe</i> OR <i>vaccin</i></p>
<p><img src='/assets/images/faqs/or-search-2x.png' alt='The grippe filter with vaccin added as an alternative, ready to apply.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 355;'></p>

<p><b>NOT — Exclude items containing a keyword</b></p>
<ol>
  <li>Enter <i>grippe</i> and <i>vaccin</i> as two separate keyword filters, as in the AND example.</li>
  <li>Click the <i>vaccin</i> filter and select <b>NOT contains</b>.</li>
  <li>Select <b>Apply changes</b>.</li>
</ol>
<p>Impresso returns items containing <i>grippe</i> but excludes those that also contain <i>vaccin</i>.</p>
<p><b>Result</b> — <i>grippe</i> AND NOT <i>vaccin</i></p>
<p><img src='/assets/images/faqs/not-search-2x.png' alt='The vaccin filter with NOT contains selected above the Apply changes button.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 365;'></p>

<p><b>Combining conditions</b></p>
<p>You can combine these strategies. For example, to find discussions of influenza or epidemics that also mention vaccination, group <i>grippe</i> and <i>épidémie</i> in one filter using OR, then add <i>vaccin</i> as a separate filter.</p>
<p><b>Result</b> — (<i>grippe</i> OR <i>épidémie</i>) AND <i>vaccin</i></p>
<p><img src='/assets/images/faqs/combined-search-2x.png' alt='One filter groups grippe OR épidémie. A second filter requires vaccin.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 244;'></p>

<p><b>Typing the operators</b></p>
<p>You can also type AND, OR and NOT in the keyword search box. Write them in capital letters.</p>
<table class='table table-sm'>
  <thead><tr><th>Query</th><th>What it finds</th></tr></thead>
  <tbody>
    <tr><td><i>grippe OR vaccin</i></td><td>Items containing at least one of the two keywords.</td></tr>
    <tr><td><i>grippe AND vaccin</i></td><td>Items containing both keywords.</td></tr>
    <tr><td><i>grippe NOT vaccin</i></td><td>Items containing <i>grippe</i> but not <i>vaccin</i>.</td></tr>
    <tr><td><i>(grippe OR épidémie) AND vaccin</i></td><td>Items containing <i>vaccin</i> and at least one of the keywords in parentheses.</td></tr>
  </tbody>
</table>
<p>Without an operator, several words are searched as an exact phrase. Commas and lowercase words such as <i>or</i> are ordinary text. To search for a capitalised AND, OR or NOT as a word, put the phrase in double quotes, for example <i>"grippe OR vaccin"</i>.</p>
<p>Some combinations cannot be expressed with filters, such as <i>(grippe AND vaccin) OR épidémie</i>. Impresso then shows a hint and does not run the search.</p>

<p>If your search returns too few results, try removing a filter or adding alternative spellings with OR. Historical spelling variations and text recognition errors can affect keyword searches.</p>

## Which query syntax can I use in keyword searches? {#which-query-syntax-can-i-use}

### Several words are searched as a phrase. You can also find words that are close together, and combine keywords with AND, OR and NOT, using filters in the Web App or operators in the Python library.

<table class='table table-sm'>
  <thead><tr><th>I want to find</th><th>In the Web App</th><th>In the Python library</th></tr></thead>
  <tbody>
    <tr><td>A word</td><td><code>grippe</code></td><td><code>term="grippe"</code></td></tr>
    <tr><td>An exact phrase</td><td><code>grippe espagnole</code></td><td><code>term="grippe espagnole"</code></td></tr>
    <tr><td>Words close together</td><td><code>"vente vins"~5</code></td><td><code>term='"vente vins"~5'</code></td></tr>
    <tr><td>All keywords</td><td>Enter <i>vente</i> and <i>vins</i> one after the other.</td><td><code>term=AND("vente", "vins")</code></td></tr>
    <tr><td>At least one keyword</td><td>Click the <i>vente</i> filter, select <b>‘OR’ …</b> and enter <i>vins</i>.</td><td><code>term=OR("vente", "vins")</code></td></tr>
    <tr><td>One keyword but not another</td><td>Enter both, then set <i>vins</i> to <b>NOT contains</b>.</td><td><code>term=AND("vente") &amp; ~AND("vins")</code></td></tr>
    <tr><td>Alternatives and a required word</td><td>Group <i>vente</i> and <i>vins</i> with OR, then enter <i>prix</i> as a separate filter.</td><td><code>term=OR("vente", "vins") &amp; AND("prix")</code></td></tr>
  </tbody>
</table>
<p>See <a href='#how-to-make-and-and-or-queries'>How do I make AND, OR and NOT queries?</a> for step-by-step instructions in the Web App.</p>

<p><b>Finding words that are close together</b></p>
<p>Put the words in quotation marks and add <code>~</code> and a number from 1 to 5. The number indicates how many other words may stand between your keywords. For example, <code>"vente vins"~5</code> also finds <i>vente de vins</i>. Higher numbers can also find the words in reverse order.</p>
<p>Use straight quotation marks and leave no space before <code>~</code>. You can use this syntax to search the text and titles of content items, image captions and text reuse passages.</p>

<p><b>What does Impresso ignore?</b></p>
<ul>
  <li><b>Capital letters and accents.</b> <i>Épidémie</i> and <i>epidemie</i> give the same results.</li>
  <li><b>Punctuation.</b> <i>vente-vins</i> gives the same results as <i>vente vins</i>.</li>
  <li><b>Some very common words.</b> The phrases <i>vente et vins</i> and <i>vente ou vins</i> give the same results.</li>
  <li><b>Some word endings.</b> Depending on the language, a search can also find other forms of a word.</li>
</ul>

<p><b>What is not supported?</b></p>
<ul>
  <li><b>Wildcards.</b> <code>vent*</code> gives the same results as <code>vent</code>.</li>
  <li><b>Tolerance for spelling differences.</b> <code>~</code> measures the distance between words, not between letters. Add spelling variants with OR instead.</li>
  <li><b>OR between separate filters.</b> A search such as (<i>vente</i> AND <i>vins</i>) OR <i>prix</i> is not possible. Run two searches instead.</li>
</ul>

<p><b>Using the Python library</b></p>
<p>Import the operators with <code>from impresso import AND, OR</code>. The <a href='https://impresso-project.ch/datalab/notebooks/impresso-py-search/'>Python search tutorial</a> in the Impresso Datalab shows how to use them.</p>
<p>Two further options, which you can import in the same way, change how several words are read. <code>Fuzzy("vente vins")</code> is equivalent to <code>"vente vins"~1</code>. <code>Soft("vente vins")</code> finds items containing at least one of the words.</p>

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

## What does the Ngram Viewer show? {#what-are-ngram}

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
<p><img src='/assets/images/faqs/unigram-trends-2x.png' alt='Yearly mentions per million tokens for grippe, influenza and épidémie. The curve for grippe peaks in 1918.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 274;'></p>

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

### Use filters to select the material in which the Ngram Viewer counts words. For example, you can restrict the analysis to a particular language, newspaper or period. You cannot restrict it to texts containing an additional keyword or phrase.

<p>The Ngram Viewer distinguishes between the words you want to count and the material in which you want to count them.</p>
<ul>
  <li><b>Enter unigram(s)</b> specifies the words whose frequencies you want to investigate.</li>
  <li><b>Search filters</b> determine which material is included in the analysis.</li>
</ul>
<p>For example, you can investigate how frequently <i>grippe</i> appeared in French-language newspapers published in Switzerland between 1910 and 1930. Enter <i>grippe</i> as your unigram and select the corresponding language, country of publication, media type and date filters.</p>
<p><img src='/assets/images/faqs/unigram-filters-2x.png' alt='Ngrams filtered to French-language newspapers published in Switzerland from 1910 to 1930.' style='width: 303px; max-width: 100%; height: auto; aspect-ratio: 303 / 400;'></p>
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

## How do I restrict a search to a date range? {#how-do-i-restrict-a-search-to-a-date-range}

### Use the Publication date filter to limit your search to a day, a month, a year or a longer period. The timeline shows how your results are distributed over time.

<p>Click <b>Add new date filter</b> below the timeline. Select <b>Published between</b> and enter the start and end dates or choose them from the calendars. Click <b>Apply</b>.</p>
<p>For example, to study newspaper coverage of the opening months of the First World War, enter <b>1914-07-28</b> as the start date and <b>1914-12-31</b> as the end date.</p>
<p><img src='/assets/images/faqs/publication-date-2x.png' alt='Publication date timeline with Published between set to 28 July and 31 December 1914 and the Apply button below.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 338;'></p>
<p>You can change the dates later or click <b>Reset</b> in the Publication date filter to remove the date restriction.</p>
<p>Switching between <a href='https://impresso-project.ch/app/faq#relative-vs-absolute-year-graph'>SUM and %</a> or between the <a href='https://impresso-project.ch/app/faq#linear-vs-power-scale-year-graph'>LINEAR and POWER scales</a> changes how the timeline displays your results. It leaves your date range unchanged.</p>

## How do Media source, Provider, Media type and Source medium differ? {#how-do-media-source-provider-media-type-and-source-medium-differ}

### Use Media source to select a newspaper or radio programme and Provider to select the institution that supplied it. Media type distinguishes newspapers from radio broadcasts. Source medium tells you whether the material is preserved as print, audio or typescript.

<p>Each filter answers a different question.</p>
<ul>
  <li><b>Media source</b> — Which newspaper or radio programme published or broadcast the item? Examples include <i>Journal de Genève</i> and <i>Le téléphone sonne</i>.</li>
  <li><b>Provider</b> — Which institution supplied the material to Impresso? One example is the Institut national de l’audiovisuel (INA).</li>
  <li><b>Media type</b> — Was the item published in a newspaper or broadcast on the radio?</li>
  <li><b>Source medium</b> — Is the source a printed document, an audio recording or a typescript?</li>
</ul>
<p><img src='/assets/images/faqs/source-filters-2x.png' alt='Search filters showing Media source and Provider, with Media type expanded to show newspaper and radio broadcast and Source medium expanded to show print, audio and typescript.' style='width: 297px; max-width: 100%; height: auto; aspect-ratio: 297 / 400;'></p>

<p><b>Why distinguish between Media type and Source medium?</b></p>
<p>A radio broadcast may survive as an audio recording or a written script. Select <b>audio</b> to study a presenter’s pronunciation or delivery. Select <b>typescript</b> to study how broadcasts were prepared in writing.</p>

<p><b>How can I combine these filters?</b></p>
<p>To research French radio coverage of influenza, search for <i>grippe</i> and select <b>radio broadcast</b> under <b>Media type</b>. Choose <b>INA</b> under <b>Provider</b> and <i>Le téléphone sonne</i> under <b>Media source</b>. Use <b>Source medium</b> to narrow the results further where several formats are available.</p>
<p>Learn more about <a href='https://impresso-project.ch/app/faq#which-newspapers'>the Impresso corpus</a> and <a href='https://impresso-project.ch/app/faq#how-do-i-find-listen-to-and-cite-a-radio-broadcast'>how to find, listen to and cite a radio broadcast</a>.</p>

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
<p><img src='/assets/images/faqs/timeline-sum-2x.png' alt='SUM shows the number of items matching grippe each year, with a peak of 6,791 items.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 191;'></p>
<p><img src='/assets/images/faqs/timeline-percent-2x.png' alt='The same search with % selected shows the share of matching items each year, peaking at 1.5%.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 191;'></p>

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
<p><img src='/assets/images/faqs/timeline-sum-2x.png' alt='LINEAR shows the peak for grippe in 1918 alongside smaller peaks in other years.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 191;'></p>

<p><b>POWER</b></p>
<p>Use the power scale when you want to identify particularly pronounced peaks.</p>
<p>Impresso uses a fourth-power transformation. This makes large values stand out more strongly, while differences between smaller values become harder to distinguish.</p>
<p><img src='/assets/images/faqs/timeline-power-2x.png' alt='POWER SCALE emphasises the same 1918 peak and compresses the smaller peaks towards the baseline.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 191;'></p>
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
<p><img src='/assets/images/faqs/transcript-interval-2x.png' alt='The highlighted bar represents 3,404 content items with transcripts between 5,629 and 5,829 tokens long.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 174;'></p>

<p><b>How to select a length range</b></p>
<ol>
  <li>Locate <b>Transcript length</b> in the search filters.</li>
  <li>Move the left slider to set the minimum length.</li>
  <li>Move the right slider to set the maximum length.</li>
  <li>Click <b>Apply</b> to update your search results.</li>
</ol>
<p><img src='/assets/images/faqs/transcript-range-2x.png' alt='The right slider sets the maximum length to 52,721 tokens. The Apply button is below the slider.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 197;'></p>
<p>To change an existing restriction, adjust the sliders and click <b>Apply changes</b>. Select <b>Reset</b> to remove the restriction.</p>

<p><b>When is this useful?</b></p>
<p>If you are looking for extended discussions of a subject, you can exclude very short items such as brief notices. Conversely, restricting your search to shorter transcripts can help you investigate news briefs or other short forms of reporting.</p>
<p>Keep in mind that transcript length depends on the quality of text recognition and the way documents have been divided into individual content items. A short transcript may also result from incomplete text recognition or incorrect segmentation.</p>

## How does image search work? {#how-does-the-image-search-work}

### You can search for images using words in their captions or find visually similar images using an example from the Impresso corpus. You can also filter images by their characteristics and publication context.

<p><b>Searching image captions</b></p>
<p>Open <a href='https://impresso-project.ch/app/search/images'>Search Images</a>, enter one or more words and press Enter. Impresso searches the captions of images detected on newspaper pages. The results summary refers to the caption as the <b>title</b>.</p>
<p>For example, search for <i>tour Eiffel</i>. The two illustrations below mention the Eiffel Tower in their shared caption, even though neither shows the tower itself. Conversely, a picture of the tower may be missing from your results if its caption is missing, uses different words or contains errors introduced by optical character recognition (OCR).</p>
<p><img src='/assets/images/faqs/image-captions-2x.png' alt='Search Images results for tour Eiffel showing two illustrations from La Dépêche and the View similar images buttons.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 322;'></p>

<p><b>Finding visually similar images</b></p>
<p>Select <b>View similar images</b> below a result. Impresso uses a machine learning model to compare the selected image with other images in the corpus. If a caption filter is still active, remove it to include images with different captions.</p>
<p>This can help you trace the circulation of a photograph or find variations of an illustration. For example, the results below show versions of the same drawing in <i>La Charente</i> and <i>La Dépêche</i>. Other results may share a similar composition without depicting the same subject or coming from the same source.</p>
<p><img src='/assets/images/faqs/image-similarity-2x.png' alt='A reference image from La Dépêche in the sidebar and a similar drawing published in La Charente six days earlier.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 267;'></p>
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
<p><img src='/assets/images/faqs/image-filters-2x.png' alt='Expanded Visual content, Technique, Communication goal and Content type filters in the image search sidebar.' style='width: 205px; max-width: 100%; height: auto; aspect-ratio: 205 / 400;'></p>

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
<p><img src='/assets/images/faqs/radio-filter-2x.png' alt='Media type filter with radio broadcast ticked and the Apply button below.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 176;'></p>
<p>Use the date and <b>Media source</b> filters to narrow the results to a particular period or programme. To see which programmes and years are available, open <a href='https://impresso-project.ch/app/sources'>Explore → Sources</a>.</p>
<p><img src='/assets/images/faqs/radio-results-2x.png' alt='Search results for grippe restricted to radio broadcasts, showing a result from Le téléphone sonne with its date, listening time and archive.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 89;'></p>

<p><b>Listening and following the transcript</b></p>
<p>Open a broadcast from the results. For example, <a href='https://impresso-project.ch/app/audio-content-item/TelSonne-1995-09-21-a-i0001'>Les ravages de la grippe et comment s’en protéger</a> is an episode of <i>Le téléphone sonne</i> broadcast on 21 September 1995 and provided by the Institut national de l’audiovisuel (INA).</p>
<p>The <b>Transcript</b> tab shows the available transcription and audio player. <b>Listening time</b> indicates the duration of the recording.</p>
<p>Select <b>Play</b> to listen to the recording. As the audio plays, the corresponding words in the transcript are highlighted automatically, allowing you to follow the spoken text.</p>
<p>Conversely, click any word in the aligned transcript to jump to the corresponding point in the recording. You can also use the playback slider to navigate through the broadcast.</p>
<p>With partial access, you may see the player and read the transcript even if you cannot play the recording.</p>

<p><b>How reliable are the transcripts?</b></p>
<p>The organisations that provide the recordings use automatic speech recognition (ASR) to produce the transcripts you search in Impresso. Even clear speech can be <a href='https://impresso-project.ch/app/faq#i-have-noticed-mistakes'>transcribed incorrectly</a>, especially when speakers switch languages or a voice-over overlaps with the original speech.</p>
<p>Before analysing or quoting a passage, check it against the recording whenever your access permissions allow.</p>

<p><b>Citing a radio broadcast</b></p>
<p>Open the <b>Cite as</b> tab for citation details. Include the episode title, programme, broadcast date, archive and a link to the item. If you refer to a particular passage, add its timestamp. See the <a href='https://impresso-project.ch/app/faq#how-can-i-cite-impresso'>guidance on citing Impresso material</a> for examples and conditions on quotations.</p>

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

<p><b>Combining Semantic with keywords and filters</b></p>
<p>You can narrow a semantic search with keywords and filters, for example with a time period or a newspaper. Impresso applies them first. It then compares only the matching content items with your query and ranks them by similarity.</p>
<p>For example, narrow the search above to items about influenza published between 1918 and 1920.</p>
<ol>
  <li>Select <b>Semantic</b>, enter <i>measures taken to prevent the spread of infectious diseases</i> and press Enter. In the window that opens, click <b>Search</b>. Close the window when the search is done. Your query is now a filter below the search field.</li>
  <li>Switch to <b>Keywords</b>, enter <i>grippe</i> and press Enter. Your semantic query stays active.</li>
  <li>In the <a href='#how-do-i-restrict-a-search-to-a-date-range'>Publication date</a> filter, click <b>Add new date filter</b> and enter <b>1918-01-01</b> as the start date and <b>1920-12-31</b> as the end date. Click <b>Apply</b>.</li>
</ol>
<p>All results now come from these years and contain the keyword. The keyword does not affect the ranking, which depends only on how similar the content is to your query.</p>
<p>A semantic search shows only the content items most similar to your query, not every relevant one. The number of results, the timeline and the numbers in the filters therefore do not tell you how often a topic occurs in the corpus. To find other items, change your query, keywords or filters.</p>

<p><b>Prompt</b></p>
<p>Use <b>Prompt</b> when you would like help developing a search strategy. You can describe your research interests in everyday language and ask Impresso’s AI assistant, Barista, to suggest search terms or help refine your query.</p>
<p>For example, you could ask Barista the following question.</p>
<blockquote><p>Which French and German search terms could I use to investigate public reactions to the Spanish flu in Switzerland between 1918 and 1920?</p></blockquote>
<p>Review the suggested terms and filters before using them. AI-generated suggestions can contain errors or overlook historical terminology.</p>
<p>Prompt is available when the Barista service is enabled.</p>

<p><b>Switching between search modes</b></p>
<p>Select a different mode above the search field to change how you enter your next query. Switching modes alone does not clear your existing keyword filters. Check the active filters when starting a new search, as they may affect your results.</p>
