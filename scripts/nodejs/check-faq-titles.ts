// Run after `bundle exec jekyll build`. The web app displays titles as plain text,
// so FAQ question titles must not contain an encoded ampersand (&amp;).
import fs from 'node:fs';
import path from 'node:path';

type FaqFeed = Record<
  string,
  { groups: { faq: { id: string; title: string }[] }[] }
>;

const FEED = path.resolve(import.meta.dirname, '../../_site/faq/data.json');

const feed: FaqFeed = JSON.parse(fs.readFileSync(FEED, 'utf8'));
const questions = feed.en.groups.flatMap((group) => group.faq);

let failed = false;
for (const { id, title } of questions) {
  if (title.includes('&amp;')) {
    console.error(`Encoded ampersand in ${id}: ${title}`);
    failed = true;
  }
}
if (failed) process.exit(1);
