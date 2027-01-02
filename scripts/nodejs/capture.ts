import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync, existsSync, mkdtempSync } from 'node:fs'
import { parse } from 'yaml'
import assert from 'node:assert/strict'

const root = 'scripts/challenges'
const config = parse(readFileSync(root + '/titanic.yml', 'utf8'))
const { keyword, countries, years, steps } = config
const environment = process.argv[2]
assert(['dev', 'production'].includes(environment), 'Use dev or production')
const base = environment === 'dev' ? 'https://dev.impresso-project.ch' : 'https://impresso-project.ch'
const output = root + '/runs'
mkdirSync(output, { recursive: true })
const dir = mkdtempSync(output + '/' + environment + '-')
const baseline = root + '/approved/report.json'
const previous = existsSync(baseline) ? JSON.parse(readFileSync(baseline, 'utf8')) : null
const observations: Record<string, unknown> = {}
const changes: string[] = []
const review: string[] = []
let step = 'control'
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1440, height: 950 },
  deviceScaleFactor: 2,
  locale: 'en-GB',
  timezoneId: 'UTC',
})
page.setDefaultTimeout(30000)
// Optional guest transport for environments where Chromium connections reset.
if (process.env.CHALLENGE_NODE_FETCH === '1') {
  await page.route(/^https:\/\/([\w-]+\.)*impresso-project\.ch\//, async (route) => {
    const request = route.request()
    if (!['GET', 'POST'].includes(request.method())) return route.continue()
    try {
      const response = await fetch(request.url(), {
        method: request.method(),
        headers: { 'content-type': request.headers()['content-type'] ?? 'application/json' },
        body: request.postData() ?? undefined,
        signal: AbortSignal.timeout(25000),
      })
      await route.fulfill({
        status: response.status,
        contentType: response.headers.get('content-type') ?? 'application/octet-stream',
        body: Buffer.from(await response.arrayBuffer()),
      })
    } catch {
      await route.abort()
    }
  })
}
const report = {
  environment,
  captured: new Date().toISOString(),
  browser: browser.version(),
  appBuild: '',
  keyword,
  countries,
  years,
  observations,
  changes,
  review,
  error: '',
}
function record(result: object) {
  const item = { url: page.url(), ...result }
  observations[step] = item
  const before = previous?.observations[step]
  if (before)
    for (const [key, value] of Object.entries(result)) {
      if (JSON.stringify(value) !== JSON.stringify(before[key]))
        changes.push(`${step} / ${key}: ${JSON.stringify(before[key])} → ${JSON.stringify(value)}`)
    }
  console.log(step, item)
}

async function capture() {
  await page.evaluate(() => document.fonts.ready.then(() => true))
  await page.mouse.move(0, 0)
  const target = page.locator(steps[step].target).first()
  await target.scrollIntoViewIfNeeded()
  // A trial click moves the pointer and triggers a chart tooltip.
  assert(
    await target.evaluate((el) => {
      const box = el.getBoundingClientRect()
      return [0.2, 0.5, 0.8].every((x) =>
        el.contains(document.elementFromPoint(box.left + box.width * x, box.top + box.height / 2)),
      )
    }),
    'A menu or dialog covers the chart',
  )
  if (step === 'ngrams') {
    await target.getByText(/ppm/i).first().waitFor()
    const box = await target.boundingBox()
    assert(box && box.width > 600, 'Missing chart')
    await page.screenshot({
      path: dir + '/ngrams.png',
      animations: 'disabled',
      style: '.FeedbackButton__trigger { visibility: hidden }',
      clip: { x: box.x - 8, y: box.y - 60, width: box.width + 16, height: box.height + 68 },
    })
  } else {
    await target.screenshot({ path: dir + '/' + step + '.png', animations: 'disabled' })
  }
}

// Read the annual buckets bound to the visible D3 curve. Never infer counts from pixels.
async function timeline(prior?: number, initial = false) {
  const selector = steps[step].target + ' .d3-timeline path.curve'
  await page.getByText('Number of content items per year', { exact: true }).first().waitFor()
  const handle = await page.waitForFunction(
    ({ selector, years, prior }) => {
      const path = document.querySelector(selector) as
        | (SVGPathElement & {
            __data__?: { value: string; count: number }[]
          })
        | null
      if (!path?.getAttribute('d') || !path.__data__) return
      const rows = path.__data__.filter((d) => Number.isFinite(d.count))
      const sum = rows.reduce((n, d) => n + d.count, 0)
      if (!sum || sum === prior) return
      const counts = Object.fromEntries(rows.map((d) => [d.value, d.count]))
      if (!years.every((year: number) => counts[year] > 0)) return
      return {
        sum,
        values: years.map((year: number) => counts[year]),
        top: rows
          .sort((a, b) => b.count - a.count)
          .slice(0, 2)
          .map((d) => Number(d.value)),
      }
    },
    { selector, years, prior },
  )
  const data = await handle.jsonValue()
  assert(data)
  if (initial) return data.sum
  if (
    steps[step].leader &&
    (data.top[0] !== steps[step].leader || !years.every((y: number) => data.top.includes(y)))
  )
    review.push(
      `${step}: expected ${steps[step].leader} first and ${years.join(', ')} as the two peaks. Observed ${data.top.join(', ')}.`,
    )
  record({ unit: 'content items', ...data })
  await capture()
  return data.sum
}

async function verifyCountries() {
  let pill = page.locator('button.dropdown-toggle')
  for (const country of countries) pill = pill.filter({ hasText: country })
  await pill.first().waitFor()
}

const keywordButton = page.locator('button.dropdown-toggle').filter({ hasText: keyword }).first()
try {
  await page.goto(base + '/app/search')
  report.appBuild = await page.evaluate(
    () => document.querySelector<HTMLScriptElement>('script[type=module][src]')?.getAttribute('src') ?? '',
  )
  const input = page.getByPlaceholder('Search by keyword', { exact: true })
  const initial = await timeline(undefined, true)
  await input.fill(keyword)
  await input.press('Enter')
  await keywordButton.waitFor()
  const all = await timeline(initial)

  step = 'search'
  await page
    .locator('.tb')
    .filter({ hasText: /country of publication/i })
    .first()
    .getByTestId('expand-collapse-button')
    .click()
  for (const name of countries) {
    const checkbox = page
      .locator('.FilterFacetBucket')
      .filter({ hasText: name })
      .first()
      .getByRole('checkbox')
    await checkbox.press('Space')
    assert(await checkbox.isChecked(), 'Could not select ' + name)
  }
  await page.getByRole('button', { name: 'Apply', exact: true }).first().click()
  await verifyCountries()
  const filtered = await timeline(all)
  assert(filtered < all, 'Country filter did not narrow the search')
  const searchUrl = page.url()

  step = 'ngrams'
  await page
    .getByRole('link', { name: /^ngrams$/i })
    .first()
    .click()
  await verifyCountries()
  const field = page.getByPlaceholder(/search unigrams|enter a word/i)
  await field.fill(keyword)
  await field.press('Enter')
  await page.getByText(steps.ngrams.heading, { exact: true }).first().waitFor()
  const link = page.locator('a[download="unigrams.json"]')
  await page.waitForFunction(() =>
    document.querySelector<HTMLAnchorElement>('a[download="unigrams.json"]')?.href.includes('%22ppm%22'),
  )
  const payload = JSON.parse(decodeURIComponent((await link.getAttribute('href'))!.split(',')[1]))
  const series = payload.data.find((d: { label: string }) => d.label === keyword)
  const values = years.map(
    (year: number) => series.items.find((d: { date: string }) => Number(d.date) === year)?.ppm,
  )
  assert(
    values.every((v: number) => Number.isFinite(v) && v > 0),
    'Missing annual mentions',
  )
  record({ unit: 'mentions per million words', values: values.map((n: number) => Number(n.toFixed(2))) })
  await capture()

  step = 'coverage'
  await page.goto(searchUrl)
  await page.getByText('Explore', { exact: true }).first().click()
  const menu = page.locator('a[href*="/app/sources"]').first()
  const label = (await menu.innerText()).trim()
  const expected = steps.coverage.menu[environment]
  if (label.toLowerCase() !== expected.toLowerCase())
    review.push('coverage: expected ' + expected + ', found ' + label)
  await menu.click()
  await page.getByRole('button', { name: /^dismiss$/i }).click()
  await page.locator('.modal:visible').first().waitFor({ state: 'hidden' })
  await keywordButton.click()
  await page.getByRole('button', { name: /^remove$/i }).click()
  await keywordButton.waitFor({ state: 'hidden' })
  await page.keyboard.press('Escape')
  // Removing a pill can leave the adjacent country's dropdown open.
  await input.click()
  await page.locator('.dropdown-menu.show').first().waitFor({ state: 'hidden' })
  await verifyCountries()
  assert((await timeline(filtered)) > filtered, 'Remove keyword before measuring coverage')
  Object.assign(observations.coverage as object, { menu: label })
} catch (error) {
  report.error = step + ': ' + String(error)
  process.exitCode = 1
} finally {
  await browser.close()
  writeFileSync(dir + '/report.json', JSON.stringify(report, null, 2) + '\n')
  console.log(dir, changes, review, report.error)
  if (review.length) process.exitCode = 1
}
