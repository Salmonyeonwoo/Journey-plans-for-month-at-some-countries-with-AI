const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const languages = ['ko', 'en', 'zh', 'ja'];
const expected = ['1000345968','1000345978','1000345970','1000345972','1000345993','1000346055','1000346019','1000346038','1000346030','1000346047'];
const bundle = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-itinerary-content.js'), 'utf8'), bundle);
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-ancient-guide-content.js'), 'utf8'), bundle);
for (const lang of languages) {
  const markdown = fs.readFileSync(path.join(root, `content/rome-2026/${lang}/ancient_rome.md`), 'utf8');
  const ids = [...markdown.matchAll(/img\/rome-ancient-user-photos\/(\d+)\.webp/g)].map(m => m[1]);
  assert.deepEqual(ids, expected, `photo placement for ${lang}`);
  assert.equal((markdown.match(/<figcaption>/g) || []).length, 10, `captions for ${lang}`);
  assert.equal((markdown.match(/class="rome-photo"/g) || []).length, 10, `responsive figures for ${lang}`);
  for (const id of ids) assert.ok(fs.statSync(path.join(root, `img/rome-ancient-user-photos/${id}.webp`)).size > 0);
  assert.ok(markdown.includes('https://colosseo.it/en/area/the-colosseum/'));
  assert.ok(markdown.includes('https://colosseo.it/en/area/the-roman-forum/'));
  assert.ok(markdown.includes('https://colosseo.it/en/area/the-palatine/'));
  const html = bundle.window.ROME_ITINERARY_CONTENT[lang];
  for (const doc of ['master','strike','prices','metro','ancient']) assert.ok(html[doc], `${lang}: ${doc}`);
  assert.equal((html.ancient.match(/<figcaption>/g) || []).length, 10);
  if (lang !== 'ko') assert.doesNotMatch(markdown, /[가-힣]/, `untranslated Korean in ${lang}`);
}
const page = fs.readFileSync(path.join(root, 'rome-itinerary.html'), 'utf8');
assert.match(page, /id="romeTabAncient"[^>]*data-document="ancient"/);
console.log('Ancient Rome guide: four locales, all ten images and captions, existing document tabs, and official links verified.');
