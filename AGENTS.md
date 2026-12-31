# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this repo is

The public website of the impresso project (https://impresso-project.ch), built with Jekyll (3.9.x, see `Gemfile`, `.ruby-version`). Deployed via GitHub Pages.

## Running the site

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Build check: `bundle exec jekyll build`.

## Where content lives

| Content                   | Location                                                                     |
| ------------------------- | ---------------------------------------------------------------------------- |
| Standalone pages          | `pages/` (permalink in front matter, e.g. `/project/`)                       |
| Collections               | `_people`, `_partners`, `_glossary`, `_labs`, `_events`, `_releases`, `_announcements`, `_conferences`, `_faq` |
| Collection URLs           | Set in `collections:` and `defaults:` in `_config.yml`                       |
| Layouts / includes        | `_layouts/`, `_includes/`                                                    |
| Structured site data      | `_data/*.json` and `_data/*.yaml` (available as `site.data.<name>`)          |
| Blog posts                | `_posts/` (named `YYYY-MM-DD-slug.md`)                                       |

`_config.yml` excludes `scripts`, `dep_pages`, `node_modules`, `v1.0.0`, and `vendor`. `old_pages/` and `_site/` are not source; do not edit `_site/`.

## FAQ

- `_faq/` is a Jekyll collection with one Markdown file per FAQ group. The content is in the body: each question is a `## Question {#id}` heading followed by its answer as HTML. The front matter holds `title` (the group title), `lang`, and `order` (listing order). The `faq` collection uses `layout: page` and `parentUrl: /faq/` (set in `_config.yml` defaults), so the pages match `/project/`. The FAQ menu and sub-links are in `_data/navigation.yaml`.
- `_data/faqpage.json` is the original seed. `scripts/faq-to-md.py` regenerates the bodies of all `_faq` pages from it, and it overwrites any manual edits to those bodies. Edit the Markdown pages directly from now on, and only run the script if you want to reset them to the JSON.
- The index page is `pages/faq.md` (`/faq/`), and it lists the `_faq` pages sorted by `order`.
- `pages/data.json` is generated at build time (`/faq/data.json`). It rebuilds the `faqpage.json` structure from the `_faq` pages by splitting each body on `<h2 id="`, so every answer's HTML must be well formed (see the HTML rules in the `faq-entry` skill).
- `_data/faq_navigation.json` arranges the questions in the Web App FAQ: sections, subsections, short sidebar labels, related questions and search aliases. It is published as `navigation` in `/faq/data.json` and does not change the `groups`. Every question needs exactly one place there (`scripts/nodejs/check-faq-navigation.ts` checks this); entries with `"shortcut": true` are additional links.
- To add a new group, create a `_faq/<slug>.md` file with `title`, `lang`, and a new `order`.
- To add a question to an existing group, use the `faq-entry` skill in `.agents/skills/faq-entry/`.

## Conventions

- Front matter: include `title` and `lang` (`en`, `fr`, or `de`, per `languages` in `_config.yml`). Use `permalink` only when the default collection URL is not wanted.
- Keep HTML in the data files valid and use single quotes for HTML attributes, as the existing content does.
- Keep changes small and in line with the existing files; do not reformat unrelated content.
- Do not commit `_site/`, `vendor/`, or `node_modules/` (they are in `.gitignore`).
