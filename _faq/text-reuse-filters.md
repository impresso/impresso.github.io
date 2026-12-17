---
title: 'Text reuse filters'
lang: en
order: 8
---

The **text reuse filters** narrow down clusters of reused passages by year, cluster size, lexical overlap, and time span.

## How to read histograms? {#how-to-read-histograms}

### Each histogram is divided into 100 slots and results are evenly distributed across them. For more details, please refer below to each specific text reuse filter.

<p>To explore a specific slot in a histogram, you can click on it and explore the passages in the range in a modal dialogue window. There you can modify the ranges and set them as an additional search criteria.</p><p><img src='/assets/images/faqs/TR-histogram-screen.png'></p>

## What is the number of passages per year? {#text-reuse-filter-year}

### This filter displays the total count of text reuse passages per year for a given query.

<p> It provides a first indication of the years during which text reuse occurred most frequently.</p><p><b>Usage example</b></p> You can use time sliders or enter precise date ranges to inspect how text reuse was distributed over time.<p><img src='/assets/images/faqs/TR-number-years-screen.png'></p>

## What is cluster size? {#text-reuse-filter-textReuseClusterSize}

### The cluster size filter shows the distribution of text reuse cluster sizes, meaning how many passages each cluster contains.

<p>The histogram provides a visual overview of this distribution, highlighting the highest cluster size count. It groups clusters by size and displays their total number.</p><p>To determine the range each slot in the histogram represents, we take the largest cluster size from the query results and divide it by 100. For example, if the largest cluster has 400 passages, we calculate 400 / 100 = 4. This means that each slot in the histogram covers a range of 4 passages. The first slot represents clusters with 2 to 5 passages (with 2 being the minimum possible size), the next slot represents clusters with 6 to 10 passages, and so on.</p><p><img src='/assets/images/faqs/TR-cluster-size1-screen.png'></p><p>It's important to note that the data may include very large clusters with zero or very low lexical overlap. For example, there is a cluster with over 45,000 passages but 0% lexical overlap. To make the results more meaningful, we recommend setting a lexical overlap filter to at least 1% to exclude these large, less relevant clusters and obtain more intelligible insights.</p><p><b>Usage example</b> You can use the sliders to specify a range of interest for cluster sizes. For example, you can filter out smaller clusters or focus on larger ones, depending on the type of content you're interested in analyzing. Filtering by cluster size allows you to exclude or focus on outliers, but keep in mind that different cluster sizes can correspond to different types of content.</p><p><img src='/assets/images/faqs/TR-cluster-size2-screen.png'></p>

## What is lexical overlap? {#text-reuse-filter-textReuseClusterLexicalOverlap}

### This filter reveals the distribution of lexical overlap in percentages. Lexical overlap measures how much text is shared between different passages in a cluster.

<p>If two passages use a lot of the same words, their lexical overlap will be high. If they share fewer words, the overlap will be low.<ul><li>High overlap means the passages are very similar, almost like copies of each other.</li><li>Low overlap means the passages are different, with fewer shared words.</li></ul></p><p>The lexical overlap helps you decide how closely related the passages are to one another when searching through large collections of text.</p><p>The lexical overlap histogram is divided into 100 slots, each representing a 1% range. The results are evenly distributed across these slots. When you hover over a specific slot, the histogram displays the number of results for that percentage value. For example, if the mouseover shows “value: 72% 368 results”, it means there are 368 passages with a lexical overlap score of 72%.</p><p><img src='/assets/images/faqs/LO-histo-screen.png'></p><p><b>Usage example</b> If you want to identify near-duplicates, you can focus on clusters with high lexical overlap. On the other hand, to find passages that are related but not identical, look for clusters with lower lexical overlap.</p><p><img src='/assets/images/faqs/LO-histo2-screen.png'></p>

## What is time span in days? {#text-reuse-filter-textReuseClusterDayDelta}

### The time span in days filter helps you analyse the temporal distribution of text reuse within clusters of articles.

<p>It calculates the number of days between the earliest and latest publication dates of articles that share reused text passages. This is particularly useful for identifying the speed and pattern of text reuse over time, whether it happens quickly or slowly.</p><p>The histogram divides the maximum time span from your query results by 100, with each slot representing a specific range of days. For example, if a query returns clusters with a maximum time span of 6,000 days, each slot in the histogram would cover 60 days. The first slot represents the range 1-59 days, the second covers 60-119 days, and so on.</p><p><b>Usage example</b> Suppose you're researching the spread of articles related to the Watergate scandal across various newspapers. By using the “time span in days” filter, you can analyze how quickly news of the scandal was picked up and republished by different media outlets.</p><p><img src='/assets/images/faqs/TS-histo-screen.png'></p><p>You can either set the time span through the slider, or by adding a custom span through the search bar as shown below:</p><p><img src='/assets/images/faqs/TR-timespan-filter-screen.png'></p>

## How to filter by text reuse clusters? {#text-reuse-filter-textReuseCluster}

### This filter allows you to sort and filter for specific text reuse clusters, organized by the number of passages they contain.

<p>The list of clusters is generated based on a query, with each cluster providing key details for analysis.</p><p><b>Usage example</b> For each cluster, you’ll find the following information:<ul><li>Passage count: The number of passages in the cluster.</li><li>Lexical overlap: The percentage of shared words between passages in the cluster.</li><li>Time period: The time span between the earliest and latest publication dates.</li><li>Years covered: The specific years spanned by the cluster.</li></ul></p><p><img src='/assets/images/faqs/CS-filter-screen.png'></p><p>A snippet preview of each passage is also provided. You can manually select clusters for closer inspection within the text reuse feature or analyze them further in other Impresso components, such as the search function.</p>
