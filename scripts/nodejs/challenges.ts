import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { marked } from 'marked'
import { parse } from 'yaml'
import { PDFDocument } from 'pdf-lib'

const src = 'scripts/challenges'
const out = src + '/preview'
mkdirSync(out, { recursive: true })
const read = (file: string) => readFileSync(src + '/' + file, 'utf8')
const meta = parse(read('titanic.yml'))
const report = JSON.parse(read('approved/report.json'))
assert(!report.error && !report.review.length, 'Review the capture before publishing')
for (const key of ['keyword', 'years', 'countries']) assert.deepEqual(report[key], meta[key])
const results = report.observations
const years: number[] = report.years
const title = 'Impresso Challenges · ' + meta.title
const date = report.captured.slice(0, 10)
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const dataURL = (file: string, mime: string) =>
  'data:' + mime + ';base64,' + readFileSync(file).toString('base64')
const number = (value: number) => value.toLocaleString('en-US', { maximumFractionDigits: 2 })

function figure(id: string, alt: string) {
  const row = results[id]
  assert(row && Object.hasOwn(meta.steps, id), 'Unknown screenshot ' + id)
  const labels: Record<string, string> = {
    control: 'All countries',
    search: meta.countries.join(' and '),
    ngrams: 'Ngrams',
    coverage: 'Corpus overview',
  }
  const info = years.map((year, i) => `<span>${year} · <b>${number(row.values[i])}</b></span>`).join(' ')
  return `<figure><a href="${escape(row.url)}">${escape(labels[id])} ↗</a>
  <img alt="${escape(alt)}" src="${dataURL(src + '/approved/' + id + '.png', 'image/png')}">
  <figcaption>${info} <small>${escape(row.unit)}</small></figcaption></figure>`
}

function comparison() {
  return `<div class="compare"><a href="${escape(results.search.url)}">Reopen the two-country search ↗</a>
    <table><thead><tr><th>Year</th><th>Matches</th><th>All items</th></tr></thead>
    <tbody>${years.map((y, i) => `<tr><th>${y}</th><td>${number(results.search.values[i])}</td><td>${number(results.coverage.values[i])}</td></tr>`).join('')}</tbody></table>
    <p>For every 1,000 items in a year, how many mention <em>Titanic</em>?</p>
    <strong>Matches ÷ all items × 1,000</strong></div>`
}

function html() {
  const css = read('print.css').replace(
    /url\((\w+)\)/g,
    (_, family) => 'url(' + dataURL('assets/fonts/' + family + '-Variable.woff2', 'font/woff2') + ')',
  )
  const pages = read('titanic.md')
    .trim()
    .split(/\n(?=## )/)
  assert.equal(pages.length, 3)
  const render = (s: string) => marked.parse(s, { async: false })
  const sections = pages.map((page, index) => {
    const [body, question] = page.replace('{{menu}}', escape(results.coverage.menu)).split('\n> ')
    const [intro, ...images] = body.split('\n![')
    assert(question && images.length, 'Expected images and a reflection question')
    const figures = images
      .map((image) => {
        const match = image.trim().match(/^(.+)\]\(([a-z]+)\)$/)
        assert(match, 'Use ![alt text](step) on its own line')
        return figure(match[2], match[1])
      })
      .join('')
    return `<section><header>impresso &nbsp; / &nbsp; Challenges <span>${escape(meta.title)} &nbsp; · &nbsp; 0${index + 1} / 03</span></header>
      <main>${render(intro)}<div class="charts">${figures}${index === 2 ? comparison() : ''}</div>
      <aside>${render(question)}</aside></main>
      <footer>Pilot v${meta.version} · Guest view · ${report.environment} · ${date}<span>Use the links above the charts to explore live results ↗</span></footer></section>`
  })
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)}</title><style>${css}</style></head><body>${sections.join('\n')}</body></html>`
}
if (process.argv[2] === 'html') writeFileSync(out + '/index.html', html())
else {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.emulateMedia({ media: 'print' })
    await page.goto(pathToFileURL(out + '/index.html').href)
    await page.evaluate(() => document.fonts.ready.then(() => true))
    assert(
      await page.evaluate(
        () =>
          [...document.images].every((img) => img.naturalWidth > 0) &&
          [...document.querySelectorAll('section')].every(
            (el) => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth,
          ),
      ),
      'Missing image or page overflow',
    )
    const pdf = await PDFDocument.load(
      await page.pdf({ printBackground: true, preferCSSPageSize: true, tagged: true }),
    )
    assert.equal(pdf.getPageCount(), 3)
    pdf.setTitle(title)
    pdf.setAuthor('Impresso project')
    pdf.setSubject('Titanic · ' + report.environment + ' · ' + date)
    writeFileSync(out + '/titanic.pdf', await pdf.save())
  } finally {
    await browser.close()
  }
}
