const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const sourceRoot = path.join(root, 'content', 'rome-2026');
const languages = ['ko', 'en', 'zh', 'ja'];
const read = (language, document = 'ticket_savings') => fs.readFileSync(path.join(sourceRoot, language, `${document}.md`), 'utf8');
const structure = (text) => ({
  h2: (text.match(/^## /gm) || []).length,
  h3: (text.match(/^### /gm) || []).length,
  tableRows: text.split('\n').filter((line) => /^\|/.test(line) && !/^\|\s*:?-{3,}/.test(line)).length,
  ordered: (text.match(/^\s*\d+\. /gm) || []).length,
  bullets: (text.match(/^\s*\* /gm) || []).length
});
const currencyValues = (text) => text.match(/€\s?\d+(?:\.\d+)?(?:\+)?/g) || [];

const priceOriginal = read('ko');
assert.equal(structure(priceOriginal).h2, 3, 'Korean ticket source has three major sections');
assert.equal(structure(priceOriginal).h3, 6, 'Korean ticket source has all six savings tips');
assert.match(priceOriginal, /ticketing\.colosseo\.it/);
assert.match(priceOriginal, /tickets\.museivaticani\.va/);
for (const language of languages) {
  const text = read(language);
  assert.ok(text.trim(), `empty ticket guide for ${language}`);
  assert.deepEqual(structure(text), structure(priceOriginal), `ticket Markdown structure differs for ${language}`);
  assert.deepEqual(currencyValues(text), currencyValues(priceOriginal), `ticket Euro values differ for ${language}`);
  for (const invariant of ['ticketing.colosseo.it', 'tickets.museivaticani.va', 'Forum Pass SUPER', 'Full Experience Arena', '24h Only Arena', '08:15 ~ 08:30', '13:30 ~ 15:00']) {
    assert.ok(text.includes(invariant), `ticket guide missing ${invariant} for ${language}`);
  }
  if (language !== 'ko') assert.doesNotMatch(text, /[가-힣]/, `untranslated Korean remains in ticket guide for ${language}`);
}

const metroOriginal = read('ko', 'metro_transit');
assert.match(metroOriginal, /Tap & Go/);
for (const language of languages) {
  const text = read(language, 'metro_transit');
  assert.ok(text.trim(), `empty metro guide for ${language}`);
  assert.deepEqual(structure(text), structure(metroOriginal), `metro Markdown structure differs for ${language}`);
  assert.deepEqual(currencyValues(text), currencyValues(metroOriginal), `metro Euro values differ for ${language}`);
  for (const invariant of ['Tap & Go', 'Cavour', 'Barberini', 'Roma Pass', 'ATAC']) {
    assert.ok(text.includes(invariant), `metro guide missing ${invariant} for ${language}`);
  }
  if (language !== 'ko') assert.doesNotMatch(text, /[가-힣]/, `untranslated Korean remains in metro guide for ${language}`);
}

const generated = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'rome-itinerary-content.js'), 'utf8'), generated);
for (const language of languages) {
  const content = generated.window.ROME_ITINERARY_CONTENT[language];
  assert.ok(content.prices, `compiled ticket guide missing for ${language}`);
  assert.match(content.prices, /<table>/, `ticket price table not rendered for ${language}`);
  assert.match(content.prices, /Full Experience Arena|Full Experience/, `ticket options missing for ${language}`);
  assert.doesNotMatch(content.prices, /(?:^|\n)\s*\* /, `raw ticket list markup remains in ${language}`);
  assert.match(content.prices, /<li>[\s\S]*?<ul>\s*<li>/, `nested ticket list missing in ${language}`);
  assert.ok(content.metro, `compiled metro guide missing for ${language}`);
  assert.match(content.metro, /<table>[\s\S]*?<tbody>[\s\S]*?<tr>/, `metro tables not rendered for ${language}`);
  assert.doesNotMatch(content.metro, /(?:^|\n)\s*\* /, `raw metro list markup remains in ${language}`);
  assert.match(content.metro, /<li>[\s\S]*?<ul>\s*<li>/, `nested metro list missing in ${language}`);
  assert.match(content.metro, /506\s+m/, `metric distances not rendered readably for ${language}`);
}

const page = fs.readFileSync(path.join(root, 'rome-itinerary.html'), 'utf8');
const controller = fs.readFileSync(path.join(root, 'js', 'rome-itinerary-page.js'), 'utf8');
assert.match(page, /data-document="prices"/);
assert.match(page, /data-document="metro"/);
assert.match(controller, /\['master', 'strike', 'prices', 'metro', 'ancient', 'vatican'\]/);
assert.match(controller, /pricesTab:/);
assert.match(controller, /metroTab:/);

console.log('Rome review tests passed: ticket and metro guides in 4 locales, matching Markdown structure and Euro values, no untranslated Korean, and rendered tabs.');
