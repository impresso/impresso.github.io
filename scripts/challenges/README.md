# Titanic in the press

[Three-page pilot PDF](titanic-pilot.pdf) · [Capture report](approved/report.json) · [Editorial review](https://github.com/impresso/impresso-frontend/issues/2213)

Can readers distinguish attention to the sinking from attention to its film adaptations?
The exercise changes one variable at a time. First change the countries, then the counting unit,
then examine how much material survives. A peak alone cannot identify the cause.
The final question about James Cameron is an invitation to investigate. The script does not infer a historical explanation.

This pilot uses **dev** as a guest. The existing public download stays in place.
Jekyll excludes this directory. Review the pilot before migrating the remaining pages.

## Build from the saved captures

Use Node 24 or later and run these commands from the website repository root.

```sh
npm ci --prefix scripts/nodejs
(cd scripts/nodejs && npx playwright install chromium)
npm --prefix scripts/nodejs run typecheck
make challenges-html
make challenges-pdf
```

After installation, both builds work offline. Open `scripts/challenges/preview/index.html`
or `scripts/challenges/preview/titanic.pdf`. HTML embeds the local fonts and screenshots.
The PDF target rebuilds HTML, checks for overflow and missing images, and requires three pages.
The live links need a network connection.

## Check the website

```sh
make challenges-check ENV=dev
make challenges-screenshots ENV=dev
```

These are aliases. Either command checks the exercises and saves the evidence together
in a **new** directory under `scripts/challenges/runs/`. The last line gives its path.
For a future release, set `ENV=production` explicitly. Do not mix environments within one edition.
If direct Chromium connections reset, try `CHALLENGE_NODE_FETCH=1 make challenges-check ENV=dev`.
This uses Node for guest HTTP requests to Impresso. Chromium still operates the controls and renders the charts.

- **control** searches for titanic without a country filter. **search** applies both countries.
  The two tallest annual peaks should exchange places. The script reads the annual buckets
  bound to the displayed D3 curve and waits for the total to change after each filter operation.
- **ngrams** opens the tab, checks the country selection and enters the word again.
  The annual rates come from the chart's JSON link. The report does not use its filter metadata.
- **coverage** reopens the filtered search, follows Explore, removes the keyword and checks
  that both countries remain. The counts come from the publication date chart.

In `report.json`, each `values` array follows the order of `years`. The main bundle filename
identifies the app build. A change in counts is recorded in `changes`. A failed action,
missing chart or missing year stops the run with the affected step in `error`.
Unexpected peaks or menu labels appear in `review` and also cause a nonzero exit.
For a negative check, temporarily change the search leader in `titanic.yml` to 1900.
Run the check and look for a search warning. Restore the expected year afterwards.
No capture command writes to `approved/`.

## Edit and review one exercise

1. Edit the relevant section of `titanic.md`. Each level-two heading starts a page.
   Follow the introduction and two numbered instructions with one or more
   `![description](step)` lines, then one blockquote for the reflection question.
   Keep the step IDs stable. The menu name comes from the capture via `{{menu}}`.
   Put observed counts in generated captions. Keep the expected comparison in YAML.
2. After a UI change, check the visible path before editing a selector in `titanic.yml`
   or the interaction in `scripts/nodejs/capture.ts`. If an example breaks, discuss the
   finding with an editor before changing the learning objective or expected answer.
3. Inspect the report, all four images and the live links. Check for clipped labels, popovers
   and personal data. After reviewing a successful run, replace the baseline as a set.
   Substitute the actual directory name printed by the check.

```sh
run=scripts/challenges/runs/dev-XXXXXX
cp "$run"/*.png "$run/report.json" scripts/challenges/approved/
make challenges-pdf
```

4. Review HTML at phone and desktop widths and all PDF pages. For a reviewed pilot edition,
   copy `preview/titanic.pdf` to `scripts/challenges/titanic-pilot.pdf` for GitHub preview.
   Include the Markdown, configuration, captures and report changes in the PR.
   Leave draft runs and local previews untracked. Account-only workflows are outside this pilot.
