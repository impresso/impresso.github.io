---
title: 'Text reuse filters'
lang: en
order: 8
---

Use the **text reuse filters** to explore when passages appeared, how often they were reproduced and how closely their wording resembles other passages in the same cluster. You can combine these filters with keywords, media sources and other search criteria.

## How do I read the text reuse histograms? {#how-to-read-histograms}

### Each histogram groups matching passages by cluster size, lexical overlap or time span. Each bar represents a value or range of values. Its height indicates the number of matching passages in that range.

<p><b>Reading a histogram</b></p>
<p>Read the values along the horizontal axis. Move the pointer over a bar to see its range and the corresponding number of results. The ranges depend on your search and may change when you apply additional filters.</p>
<p>Several matching passages can belong to the same cluster. A bar can therefore represent many more passages than clusters.</p>

<p><b>Filtering your results</b></p>
<p>Use the sliders below a histogram to restrict the range. Alternatively, click a bar to preview the corresponding passages.</p>
<p>Adjust the minimum and maximum values and select <b>Preview filter</b> to inspect the results. For example, enter 2 in both fields under <b>Cluster size</b> to find pairs of passages.</p>
<p><img src='/assets/images/faqs/reuse-preview-2x.png' alt='Cluster size preview with both limits set to 2 and the Preview filter button.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 171;'></p>
<p>Select <b>Add to search</b> to combine the range with your current search or <b>Replace current search</b> to start a new search using the selected range.</p>

## What does the number of passages per year show? {#text-reuse-filter-year}

### The number of passages per year shows how many passages matching your search were published in each year. It helps you identify periods when the material you are investigating appeared particularly often.

<p>Each passage counts towards the year of publication of the newspaper item in which it appears. Passages from the same cluster can therefore contribute to different years.</p>
<p>Suppose a report appears in three newspapers in December 1918 and two more in January 1919. If all five passages match your search, three count towards 1918 and two towards 1919.</p>
<p>A peak may reflect widespread circulation of a report or extensive coverage of an event. It may also reflect differences in the availability of newspapers, the volume of published material or the coverage of text reuse detection. Inspect the underlying passages and sources before drawing historical conclusions.</p>

## What is cluster size? {#text-reuse-filter-textReuseClusterSize}

### Cluster size is the total number of passages belonging to a text reuse cluster. Use this filter to focus on texts that occur only a few times or on material that circulated more widely.

<p>Several passages can come from the same newspaper. The cluster size can therefore exceed the number of different newspapers represented.</p>

<p><b>How does a search affect the count?</b></p>
<p>Suppose a cluster contains five passages from four newspapers. Only two passages contain your search term.</p>
<ul>
  <li>The cluster size remains <b>5</b>.</li>
  <li>Your search returns <b>2 matching passages</b> from this cluster.</li>
  <li>Both passages contribute to the histogram bar whose range includes 5.</li>
</ul>

<p><b>How can I use this filter?</b></p>
<p>Set both limits to <b>2</b> to investigate pairs of related passages. Your other filters may match just one passage in a pair.</p>
<p><img src='/assets/images/faqs/reuse-size-2x.png' alt='Cluster size restricted to 2 for passages containing grippe and excluding vaccin.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 327;'></p>
<p>Select larger clusters to investigate material that circulated more widely. Large clusters may contain recurring advertisements, standardised notices or loosely related passages. Combine cluster size with lexical overlap and inspect individual examples to assess their relevance.</p>

## What is lexical overlap? {#text-reuse-filter-textReuseClusterLexicalOverlap}

### Lexical overlap indicates how much vocabulary the passages in a text reuse cluster have in common. Higher percentages indicate more shared vocabulary. Use the filter to distinguish closely matching texts from passages with greater variation.

<p><b>How is lexical overlap calculated?</b></p>
<p>For the original Impresso text reuse data, the calculation compares sets of distinct words after converting text to lower case and removing digits and selected punctuation. Repeated occurrences of a word count only once per passage.</p>
<p>Divide the number of distinct words shared by all passages by the number of distinct words in the passage with the largest vocabulary. Multiply by 100 to express the result as a percentage.</p>

<p><b>Simplified example</b></p>
<ul>
  <li>Passage A — The government announced new measures.</li>
  <li>Passage B — The government announced new restrictions.</li>
</ul>
<p>Each passage contains five distinct words. Four occur in both passages, giving a lexical overlap of <b>4 ÷ 5 × 100 = 80%</b>.</p>

<p><b>How should I interpret the score?</b></p>
<ul>
  <li><b>High overlap</b> can help you locate near-identical versions of a text.</li>
  <li><b>Lower overlap</b> can reflect additions, omissions, editorial changes or OCR errors.</li>
  <li><b>Zero overlap</b> can occur when no single word appears in every passage, even though individual pairs of passages share wording.</li>
</ul>
<p>Lexical overlap ignores word order. A score of 80% does not mean that 80% of a passage was copied verbatim.</p>

<p><b>How can I use this filter?</b></p>
<p>Start with a high minimum overlap to find closely matching passages. Lower the threshold to explore more substantial variations. <a href='https://impresso-project.ch/app/faq#how-to-compare-text-reuse-passages'>Compare individual passages</a> to see what accounts for the differences.</p>
<p><img src='/assets/images/faqs/reuse-overlap-span-2x.png' alt='Lexical overlap and Time span in days histograms with sliders for selecting a percentage range and an interval in days.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 282;'></p>

## What is the time span of a text reuse cluster? {#text-reuse-filter-textReuseClusterDayDelta}

### The time span of a text reuse cluster is the number of days between the earliest and latest publication dates of its passages. A span of zero days means all passages appeared on the same date.

<p><b>Examples</b></p>
<table class='table table-sm'>
  <thead><tr><th scope='col'>Earliest publication</th><th scope='col'>Latest publication</th><th scope='col'>Time span</th></tr></thead>
  <tbody>
    <tr><td>31 May 1833</td><td>31 May 1833</td><td>0 days</td></tr>
    <tr><td>12 May 1833</td><td>17 May 1833</td><td>5 days</td></tr>
    <tr><td>1 January 1900</td><td>1 January 1901</td><td>365 days</td></tr>
  </tbody>
</table>

<p><b>How can I use this filter?</b></p>
<p>Use the <b>Time span in days</b> sliders to select short intervals when investigating reports published by several newspapers on the same day or within a few days. Select longer intervals to explore recurring advertisements, commemorative articles or texts republished years later.</p>
<p>The interval alone cannot tell you how often a text appeared during that period or how quickly it travelled from one newspaper to another. Missing newspapers and gaps in the collections may also affect the observed time span.</p>

## How do I explore text reuse clusters? {#text-reuse-filter-textReuseCluster}

### Open the Clusters tab to explore groups of related passages matching your search. Each result shows a sample passage and the cluster’s size, lexical overlap and time span.

<p><b>Exploring the results</b></p>
<p>Enter a keyword or apply filters in <a href='https://impresso-project.ch/app/text-reuse'>Text Reuse</a>. The <b>Clusters</b> tab displays one representative result per matching cluster. The <b>Passages</b> tab displays individual matching passages. The same search can therefore return many more passages than clusters.</p>
<p><img src='/assets/images/faqs/reuse-clusters-2x.png' alt='Clusters ordered by oldest date first, with sample passages, cluster measures and Compare passages in cluster buttons.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 316;'></p>

<p><b>Sorting and filtering</b></p>
<p>Use <b>Order by</b> to change the sequence of results. For example, start with the oldest publications or the largest clusters. To restrict which results appear, use the cluster size, lexical overlap and time span filters.</p>

<p><b>Inspecting a cluster</b></p>
<p>Select <b>Compare passages in cluster</b> to examine related passages side by side. Where available, follow the newspaper item link to investigate the publication context.</p>

## How can I compare passages in a text reuse cluster? {#how-to-compare-text-reuse-passages}

### Compare two versions of a reused text side by side. Highlighted differences help you identify additions, omissions, editorial changes and possible OCR errors.

<p><b>Opening the comparison</b></p>
<ol>
  <li>Search for a term in <b>Text Reuse</b>.</li>
  <li>Open the <b>Passages</b> tab.</li>
  <li>Select <b>Compare with other passages in cluster</b> below a result.</li>
  <li>Use the numbered buttons above the comparison to choose another passage from the cluster.</li>
</ol>
<p>The selected passage stays on the left. The numbered buttons change the passage on the right. Use the date sort menu to change the order in which you browse the passages.</p>

<p><b>Example — Reporting on an influenza epidemic in 1833</b></p>
<p>On 31 May 1833, two newspapers published closely related reports on an influenza epidemic. Both refer to the <i>Gazette médicale</i> and discuss how long the illness lasts. Open the <a href='https://impresso-project.ch/app/text-reuse/clusters?p=1&amp;sq=CgIYAgoOEAIYByABKgZncmlwcGUKEAgCEAIYByABKgZ2YWNjaW4=&amp;sort=date'>cluster results sorted by oldest date first</a> and look for the report beginning <i>Suivant la Gazette médicale</i>. Select <b>Compare passages in cluster</b>.</p>
<p><img src='/assets/images/faqs/reuse-comparison-2x.png' alt='Two reports from 31 May 1833 compared side by side. Yellow highlights include 6 and 8 on the left, and blue highlights include six and huit on the right.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 142;'></p>
<p>Yellow marks differences in the left passage and blue marks differences in the right passage. One version gives the duration as <i>6 à 8 jours</i>, while the other spells it out as <i>six à huit jours</i> and includes additional wording.</p>
<p>The cluster contains <b>2 passages</b> with <b>56.82% lexical overlap</b> and a <b>time span of 0 days</b>. Despite the moderate overlap, the two passages share substantial wording and information.</p>

<p><b>Interpreting differences</b></p>
<p>Differences may reflect editorial decisions, spelling conventions, typesetting or OCR errors. Compare the scans of the <a href='https://impresso-project.ch/app/issue/LVE-1833-05-31-a/view?articleId=i0003&amp;text=1'>first newspaper item</a> and the <a href='https://impresso-project.ch/app/issue/NV1-1833-05-31-a/view?articleId=i0002&amp;text=1'>second newspaper item</a> where available to establish which differences appear in print.</p>
<p>Shared wording alone cannot tell you whether one newspaper copied the other or both relied on a common source.</p>

## What information describes a text reuse cluster? {#text-reuse-cluster-metadata}

### A text reuse cluster groups related passages and provides information about their number, publication dates and shared vocabulary. Together, these measures help you assess how widely a text circulated and how much its wording varied.

<p>Each cluster has an identifier and several descriptive measures.</p>
<ul>
  <li><a href='https://impresso-project.ch/app/faq#text-reuse-filter-textReuseClusterSize'>Cluster size</a> counts all passages in the cluster.</li>
  <li><b>Earliest and latest publication dates</b> mark the first and last detected occurrences in the processed corpus.</li>
  <li><a href='https://impresso-project.ch/app/faq#text-reuse-filter-textReuseClusterDayDelta'>Time span</a> measures the interval between those dates.</li>
  <li><a href='https://impresso-project.ch/app/faq#text-reuse-filter-textReuseClusterLexicalOverlap'>Lexical overlap</a> measures how much vocabulary the passages share.</li>
</ul>
<p>For example, a cluster of five passages with 43.64% lexical overlap over 979 days brings together five occurrences published over nearly three years.</p>
<p>Inspect the individual passages and their publication contexts to see how regularly the text appeared and whether some versions are more similar than others. The metadata alone cannot establish which publication first produced the text.</p>
