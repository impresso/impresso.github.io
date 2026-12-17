---
name: faq-entry
description: Transform a user's text (a question and answer, notes, or a draft) into an impresso FAQ entry for the _faq/*.md group pages. Use when the user asks to add, write, or convert text into a FAQ item.
---

# FAQ entry

Convert the user's text into one FAQ entry that matches the format of the `_faq/*.md` pages. Those pages are the source of truth, and `pages/data.json` is generated from them.

## Entry format

In the group page (for example `_faq/glossary.md`), each entry is a level-2 heading followed by its answer as HTML:

```markdown
## What is Reading Time? {#what-is-reading-time}

<p>First paragraph of the answer.</p><p>Second paragraph.</p>
```

## Steps

1. **Question**: phrase the user's text as a question the user of the platform would ask. Keep it short. Keep the user's wording when it is already a question. This becomes the heading text.
2. **Id**: lowercase kebab-case, derived from the question (for example `how-do-i-export-results`). Check that it is not already used: `grep -rn "{#<id>}" _faq/` must return nothing.
3. **Answer**: HTML only, one `<p>...</p>` per paragraph. Use `<ul><li>` or `<ol><li>` for lists, `<b>` for bold labels such as `<b>Further reading</b>`, and `<a href='...'>text</a>` for links, with single quotes for attributes. Only use content from the user's text or links the user gave you. Do not invent sources, URLs, or citations.
4. **Group**: pick the `_faq` page whose title fits the topic. The current groups are: "About the impresso project", "Access to and Use of the Impresso Corpus", "Data Processing and Text Analysis", "Search Features", "Glossary", "Managing Personal Collections", "Inspect & Compare", "Text reuse filters". If none fits, ask the user before creating a new group.
5. **Output**: show the Markdown block and the target file. Only append it to `_faq/<group-slug>.md` if the user asks for it.

## HTML rules

The data page is built by splitting on `<h2 id="`, so the answer HTML must be well formed:

- Every `<p>`, `<li>`, `<a>`, `<b>`, and `<i>` must be closed. Close a `<p>` before any `<ul>` or `<ol>`, not after it.
- Do not put `<div>` wrappers or other block markup around the answer.
- Use `</li>` before the next `<li>`, and close every `<ul>` and `<ol>`.

After appending, rebuild the site (or run `python3 scripts/faq-to-md.py` only if you want to reset all pages to `_data/faqpage.json`, which overwrites manual edits).
