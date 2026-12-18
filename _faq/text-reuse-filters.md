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
<p><img src='/assets/images/faqs/reuse-preview-2x.png' alt='Cluster size preview with both limits set to 2 and the Preview filter button.'></p>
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
<p><img src='/assets/images/faqs/reuse-size-2x.png' alt='Cluster size restricted to 2 for passages containing grippe and excluding vaccin.'></p>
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
<p>Start with a high minimum overlap to find closely matching passages. Lower the threshold to explore more substantial variations. <a href='https://impresso-project.ch/faq/text-reuse-filters/#how-to-compare-text-reuse-passages'>Compare individual passages</a> to see what accounts for the differences.</p>
<p><img src='/assets/images/faqs/reuse-overlap-span-2x.png' alt='Lexical overlap and Time span in days histograms with sliders for selecting a percentage range and an interval in days.'></p>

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

## How to filter by text reuse clusters? {#text-reuse-filter-textReuseCluster}

### This filter allows you to sort and filter for specific text reuse clusters, organized by the number of passages they contain.

<p>The list of clusters is generated based on a query, with each cluster providing key details for analysis.</p><p><b>Usage example</b> For each cluster, you’ll find the following information:<ul><li>Passage count: The number of passages in the cluster.</li><li>Lexical overlap: The percentage of shared words between passages in the cluster.</li><li>Time period: The time span between the earliest and latest publication dates.</li><li>Years covered: The specific years spanned by the cluster.</li></ul></p><p><img src='/assets/images/faqs/CS-filter-screen.png'></p><p>A snippet preview of each passage is also provided. You can manually select clusters for closer inspection within the text reuse feature or analyze them further in other Impresso components, such as the search function.</p>
