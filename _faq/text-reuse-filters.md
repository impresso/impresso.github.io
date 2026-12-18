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

### This filter reveals the distribution of lexical overlap in percentages. Lexical overlap measures how much text is shared between different passages in a cluster.

<p>If two passages use a lot of the same words, their lexical overlap will be high. If they share fewer words, the overlap will be low.<ul><li>High overlap means the passages are very similar, almost like copies of each other.</li><li>Low overlap means the passages are different, with fewer shared words.</li></ul></p><p>The lexical overlap helps you decide how closely related the passages are to one another when searching through large collections of text.</p><p>The lexical overlap histogram is divided into 100 slots, each representing a 1% range. The results are evenly distributed across these slots. When you hover over a specific slot, the histogram displays the number of results for that percentage value. For example, if the mouseover shows “value: 72% 368 results”, it means there are 368 passages with a lexical overlap score of 72%.</p><p><img src='/assets/images/faqs/LO-histo-screen.png'></p><p><b>Usage example</b> If you want to identify near-duplicates, you can focus on clusters with high lexical overlap. On the other hand, to find passages that are related but not identical, look for clusters with lower lexical overlap.</p><p><img src='/assets/images/faqs/LO-histo2-screen.png'></p>

## What is time span in days? {#text-reuse-filter-textReuseClusterDayDelta}

### The time span in days filter helps you analyse the temporal distribution of text reuse within clusters of articles.

<p>It calculates the number of days between the earliest and latest publication dates of articles that share reused text passages. This is particularly useful for identifying the speed and pattern of text reuse over time, whether it happens quickly or slowly.</p><p>The histogram divides the maximum time span from your query results by 100, with each slot representing a specific range of days. For example, if a query returns clusters with a maximum time span of 6,000 days, each slot in the histogram would cover 60 days. The first slot represents the range 1-59 days, the second covers 60-119 days, and so on.</p><p><b>Usage example</b> Suppose you're researching the spread of articles related to the Watergate scandal across various newspapers. By using the “time span in days” filter, you can analyze how quickly news of the scandal was picked up and republished by different media outlets.</p><p><img src='/assets/images/faqs/TS-histo-screen.png'></p><p>You can either set the time span through the slider, or by adding a custom span through the search bar as shown below:</p><p><img src='/assets/images/faqs/TR-timespan-filter-screen.png'></p>

## How to filter by text reuse clusters? {#text-reuse-filter-textReuseCluster}

### This filter allows you to sort and filter for specific text reuse clusters, organized by the number of passages they contain.

<p>The list of clusters is generated based on a query, with each cluster providing key details for analysis.</p><p><b>Usage example</b> For each cluster, you’ll find the following information:<ul><li>Passage count: The number of passages in the cluster.</li><li>Lexical overlap: The percentage of shared words between passages in the cluster.</li><li>Time period: The time span between the earliest and latest publication dates.</li><li>Years covered: The specific years spanned by the cluster.</li></ul></p><p><img src='/assets/images/faqs/CS-filter-screen.png'></p><p>A snippet preview of each passage is also provided. You can manually select clusters for closer inspection within the text reuse feature or analyze them further in other Impresso components, such as the search function.</p>
