// Run after `bundle exec jekyll build`. The web app arranges the questions by the
// "navigation" of the feed (_data/faq_navigation.json), so every question needs exactly
// one place there, and every link in it must lead to an existing question.
import fs from 'node:fs';
import path from 'node:path';

type Item = {
  id: string;
  label: string;
  related?: string[];
  shortcut?: boolean;
  anchor?: string;
};
type Feed = {
  en: {
    navigation: { sections: { id: string; groups: { items: Item[] }[] }[] };
    groups: { faq: { id: string; description: string[] }[] }[];
  };
};

const FEED = path.resolve(import.meta.dirname, '../../_site/faq/data.json');

const { en }: Feed = JSON.parse(fs.readFileSync(FEED, 'utf8'));
const answers = new Map(
  en.groups
    .flatMap((group) => group.faq)
    .map(({ id, description }) => [id, description.join('')]),
);
const items = en.navigation.sections.flatMap((section) =>
  section.groups.flatMap((group) => group.items),
);
const places = items.filter((item) => !item.shortcut).map((item) => item.id);

const errors: string[] = [];
for (const id of answers.keys()) {
  const count = places.filter((place) => place === id).length;
  if (count !== 1) errors.push(`${id} has ${count} places instead of 1`);
}
for (const { id, label, related = [], anchor } of items) {
  if (!label) errors.push(`${id} has no label`);
  for (const target of [id, ...related]) {
    if (!answers.has(target)) errors.push(`${id}: unknown question ${target}`);
  }
  if (anchor && !answers.get(id)?.includes(`id='${anchor}'`) && !answers.get(id)?.includes(`id="${anchor}"`)) {
    errors.push(`${id}: no element with the id ${anchor} in the answer`);
  }
}
errors.forEach((error) => console.error(error));
if (errors.length) process.exit(1);
