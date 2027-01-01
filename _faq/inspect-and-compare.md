---
title: 'Inspect & Compare'
lang: en
order: 7
---

**Inspect & Compare** helps you explore the composition of search results and collections. You can examine their distribution over time, compare sources and semantic annotations, and identify content items shared by two result sets.

## What is Inspect & Compare? {#what-compare-and-inspect}

### Inspect & Compare lets you explore the characteristics of a search result or collection and compare it with another. You can investigate publication dates, media sources, languages, named entities, topics and other metadata.

<p><b>Inspect</b></p>
<p>Use Inspect to examine one set of results or two sets side by side. You can investigate when a subject received the most coverage, which newspapers published the most material about it, and which people, places, organisations and topics appear frequently in the results.</p>

<p><b>Compare</b></p>
<p>Use Compare to explore how two sets of results overlap. For example, you can investigate which newspapers mentioned two historical figures in the same documents and how often each newspaper mentioned either figure.</p>

<p><b>What can I compare?</b></p>
<ul>
  <li>Two search queries.</li>
  <li>Two personal collections.</li>
  <li>A search query and a personal collection.</li>
  <li>Two differently filtered subsets of the same collection.</li>
</ul>
<p>Open <a href='https://impresso-project.ch/app/compare'>Inspect &amp; Compare</a> directly or select <b>Compare</b> above your search results. From a collection, select <b>Compare with</b>.</p>

<p><b>Further reading</b></p>
<p>Düring, Marten, Roman Kalyakin, Estelle Bunout and Daniele Guido (2021). <a href='https://doi.org/10.3390/info12090348'>Impresso Inspect and Compare. Visual Comparison of Semantically Enriched Historical Newspaper Articles</a>.</p>

## How do I use the Inspect and Compare views? {#how-inspect-compare}

### Enter a query on each side to examine two sets of results. Inspect shows their characteristics separately and displays their intersection. Compare uses bar charts to show how shared characteristics are distributed across the two sets.

<p><b>Example — Comparing coverage of Martin Luther and Huldrych Zwingli</b></p>
<ol>
  <li>Open <a href='https://impresso-project.ch/app/compare'>Inspect &amp; Compare</a>.</li>
  <li>Enter <i>Martin Luther</i> in query <b>A</b> and press Enter.</li>
  <li>Enter <i>Huldrych Zwingli</i> in query <b>B</b> and press Enter.</li>
  <li>Use <b>Refine</b> on either side to add filters as needed.</li>
</ol>
<p><a href='https://impresso-project.ch/app/compare?left=ChcIARACGAcgASoNTWFydGluIEx1dGhlcg==&amp;right=ChoIARACGAcgASoQSHVsZHJ5Y2ggWndpbmdsaQ=='>Open this example in Impresso</a>.</p>
<p>Check whom the results refer to. A keyword search for <i>Martin Luther</i> may also retrieve material about Martin Luther King. Where available, use the <b>Person</b> filter to distinguish between identified individuals.</p>

<p><b>Using Inspect</b></p>
<p>You can start with a single query. Once you have entered both queries, read the three columns from left to right.</p>
<ul>
  <li><b>A</b> shows all items matching the first query.</li>
  <li><b>The middle column</b> shows items matching both queries, also called the <a href='https://impresso-project.ch/app/faq#what-is-the-intersection-in-inspect-and-compare'>intersection</a>.</li>
  <li><b>B</b> shows all items matching the second query.</li>
</ul>
<p><img src='/assets/images/faqs/inspect-years-2x.png' alt='Inspect showing the Martin Luther query on the left, results in common in the middle and the Huldrych Zwingli query on the right, with publication year charts.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 126;'></p>
<p>In each publication year chart, <b>SUM</b> shows the number of matching content items per year. Select <b>%</b> to see what proportion of all content items published that year match the query.</p>
<p>Below the charts, explore media sources, languages, countries, persons, locations, topics and other characteristics. Each column ranks values independently, so a newspaper can appear in a different row in each column.</p>
<p><img src='/assets/images/faqs/inspect-sources-2x.png' alt='Media sources in the three Inspect columns. Die Tat appears second for query A and first for the intersection and query B.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 81;'></p>
<p>Select <b>Open in search page</b> above any column to examine its underlying results and refine them further.</p>

<p><b>Using Compare</b></p>
<p>Select <b>Compare A &amp; B</b> to display diverging bar charts. The charts focus on values found among the shared items. For each value, the blue bar on the left shows the count for A and the red bar on the right shows the count for B. The hatched sections mark the items in both sets.</p>
<p><img src='/assets/images/faqs/compare-bars-2x.png' alt='Country and language charts comparing item counts in A and B. Hatching near the centre marks results in common.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 110;'></p>

<p><b>Changing the scale and sort order</b></p>
<p><img src='/assets/images/faqs/compare-controls-2x.png' alt='Compare controls with the Square root scale and the order Number of shared items selected, each with an information button.' style='width: 400px; max-width: 100%; height: auto; aspect-ratio: 400 / 54;'></p>
<p>With <b>Linear</b>, bar lengths are proportional to the counts. <b>Square root</b> makes smaller values easier to see when the counts differ greatly. Changing the scale leaves the counts unchanged.</p>
<ul>
  <li><b>Number of shared items</b> ranks values by the number of items matching both queries.</li>
  <li><b>Sum of overlap percentages</b> ranks values by the relative importance of the shared items on each side. It <a href='https://impresso-project.ch/app/faq#what-is-the-intersection-in-inspect-and-compare'>adds two percentages</a> and can exceed 100. This changes the order of the bars. The labels still show counts.</li>
</ul>
<p>Select <b>More</b> to display additional values where available.</p>

## What does the intersection in Inspect & Compare mean? {#what-is-the-intersection-in-inspect-and-compare}

### The intersection contains the content items that match both queries or belong to both collections. Two sets can share a newspaper, person or topic without sharing any documents.

<p><b>Example</b></p>
<p>Suppose you search for <i>Martin Luther</i> in query A and <i>Huldrych Zwingli</i> in query B. For one newspaper, 100 articles match A, 40 match B and 10 match both.</p>
<p>The intersection for that newspaper contains <b>10 articles</b>. They already count towards each query’s total. Together the searches retrieve 100 + 40 − 10 = <b>130 distinct articles</b> from the newspaper.</p>

<p><b>Shared documents and shared characteristics</b></p>
<p>Another newspaper might publish separate articles about Luther and Zwingli without mentioning both in the same article. It can appear in both outer columns of Inspect while contributing no items to the middle column. The same distinction applies to persons, locations, organisations and topics.</p>

<p><b>Understanding the percentage-based sorting</b></p>
<p>In the first newspaper, the ten shared articles represent <b>10%</b> of the 100 articles matching A and <b>25%</b> of the 40 matching B.</p>
<p><b>Sum of overlap percentages</b> adds these two percentages to rank the newspaper against others. The resulting score of 35 gives more weight to overlap that accounts for a large share of either side. It does not mean that 35% of the 130 distinct articles match both queries.</p>

<p><b>Exploring shared documents</b></p>
<p>Select <b>Open in search page</b> in the middle column to examine the items that match both queries.</p>
