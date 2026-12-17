---
name: blog-post
description: Prepare or update an impresso blog post with appropriate metadata and a concise summary in the post's own tone. Use when asked to write, draft, or improve a blog post or its front matter.
---

# Blog post

Prepare a post for the Jekyll site using the user's draft and existing posts as sources. Preserve the author's voice and factual claims; do not invent authors, dates, images, links, or release details. Ask the user when essential information cannot be established.

## Metadata

Posts live in `_posts/YYYY-MM-DD-slug.md`. Check `_config.yml`, `_layouts/post.html`, `_includes/post.html`, and recent posts for current conventions.

- Use YAML front matter with a `title` and `lang` (`en`, `fr`, or `de`). Quote titles containing YAML-sensitive punctuation.
- For a draft, set `status: draft` and `published: false`. `status` controls the site's published-post listings; `published: false` also excludes the post from normal Jekyll builds. Neither setting makes a preview build private.
- When the user explicitly wants to publish, set `status: published` and remove `published: false` (or set it to `true`). Confirm the intended publication date; Jekyll derives it from the filename unless `date` is specified. Future-dated posts need Jekyll's `--future` option to appear before their date.
- Use `category: news` or another relevant existing category when appropriate. `categories` may be a list when multiple categories apply; do not invent categories merely to fill the field.
- `authors` is optional: use a list of confirmed slugs from `_people` (or `impresso-team`) when known. The post layout otherwise displays the default impresso team author. Do not use the older `author` field for attribution.
- `thumbnail` is optional, as is `figure`, a list of image objects with `src` and `caption`. The listing uses `thumbnail`, or the first `figure` as a fallback; image paths are relative to `assets/images/`. Only use an appropriate existing or supplied image. Figures in the body must also be included explicitly, as in existing posts.
- `seealso`, an explicit `date`, and `layout: post` are optional. The post layout is Jekyll's default for posts; add other fields only when needed and supported by the site.

## Summary and body

Write a short, accurate introductory paragraph in the same tone and language as the post, highlighting its main news and practical significance. Put it immediately after the front matter, followed by a blank line and `<!-- more -->`. The site uses this lead as the blog listing excerpt, the prominent opening on the post page, and the basis for page descriptions. Do not add a separate `summary` field for this purpose.

Keep the remaining body after the separator. Avoid duplicating the title as a level-one heading; preserve the author's content and links rather than rewriting the post unnecessarily. Flag unfinished links and missing publication details rather than guessing.

## Validation

Run `bundle exec jekyll build` when possible. To preview unpublished posts, use `bundle exec jekyll serve --unpublished` (add `--future` for future-dated posts). A preview build includes unpublished content, so do not deploy it.
