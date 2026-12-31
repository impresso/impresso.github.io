---
name: faq-entry
description: Create or update an Impresso FAQ entry in the _faq/*.md source pages from user text or a GitHub issue assigned to Copilot coding agent.
---

# FAQ entry

Create or update an FAQ entry that matches the format of the `_faq/*.md` pages. Those pages are the source of truth, and `pages/data.json` is generated from them.

## Entry format

In the group page (for example `_faq/glossary.md`), each entry has a level-2 question heading, a level-3 summary immediately below it, and then the answer paragraphs:

```markdown
## What is Reading Time? {#what-is-reading-time}

### Reading time estimates how long an article takes to read.

<p>First paragraph of the answer.</p>
<p>Second paragraph of the answer.</p>
```

For the planned FAQ data structure, map the H2 text to `title`, its anchor to `id`, the H3 text to `summary`, and each paragraph after the H3 to a `description` item.

## Steps

1. **Question**: phrase the user's text as a question the user of the platform would ask. Keep it short. Keep the user's wording when it is already a question. This becomes the H2 heading text.
2. **Id**: lowercase kebab-case, derived from the question (for example `how-do-i-export-results`). Add it as the H2 anchor and check that it is not already used: `grep -rn "{#<id>}" _faq/` must return nothing.
3. **Summary**: write a concise summary as an H3 immediately below the H2. Use only information from the user's text; do not add a separate “Summary” label.
4. **Description**: write the detailed answer after the H3 as HTML paragraphs, one `<p>...</p>` per paragraph. Use `<ul><li>` or `<ol><li>` for lists, `<b>` for bold labels such as `<b>Further reading</b>`, and `<a href='...'>text</a>` for links, with single quotes for attributes. Only use content from the user's text or links the user gave you. Do not invent sources, URLs, or citations.
5. **Group**: pick the `_faq` page whose title fits the topic. The current groups are: "About the impresso project", "Access to and Use of the Impresso Corpus", "Data Processing and Text Analysis", "Search Features", "Glossary", "Managing Personal Collections", "Inspect & Compare", "Text reuse filters". If none fits, ask the user before creating a new group.
6. **Place in the Web App FAQ**: add a new question to the fitting section of `_data/faq_navigation.json` with a short sidebar `label`, and optionally `related` question ids and search `aliases`.
7. **Implement or draft**: for a repository issue or other task asking for an FAQ change, edit the appropriate `_faq/<group-slug>.md` directly. For a request that only asks for a draft, show the Markdown block and target file without editing.

## GitHub Copilot coding-agent tasks

- For an issue assigned to Copilot coding agent, implement the requested addition or edit in the relevant `_faq/*.md` source page; do not stop after suggesting a Markdown block.
- When editing an existing entry, preserve its H2 text and ID unless the issue asks to change them, and limit changes to the requested entry.
- Do not edit `_data/faqpage.json` or generated files such as `pages/data.json`. The GitHub coding-agent workflow handles creating or updating the pull request; do not attempt to create one manually.

## HTML rules

The data page is built by splitting on `<h2 id="`, so keep the H3 summary directly after the H2 and ensure the description HTML is well formed:

- Every `<p>`, `<li>`, `<a>`, `<b>`, and `<i>` must be closed. Close a `<p>` before any `<ul>` or `<ol>`, not after it.
- Do not put `<div>` wrappers or other block markup around the answer.
- Use `</li>` before the next `<li>`, and close every `<ul>` and `<ol>`.

After appending, rebuild the site (or run `python3 scripts/faq-to-md.py` only if you want to reset all pages to `_data/faqpage.json`, which overwrites manual edits).
