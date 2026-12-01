const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const languages = ['ko', 'en', 'zh', 'ja'];
const expected = [
  '1000346306', '1000346313', '1000346323', '1000346324', '1000346363', '1000346370',
  '1000346373', '1000346386', '1000346389', '1000346409', '1000346414', '1000346424',
  '1000346433', '1000346436', '1000346437', '1000346438', '1000346439', '1000346440'
];
const bundle = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-itinerary-content.js'), 'utf8'), bundle);
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-ancient-guide-content.js'), 'utf8'), bundle);
for (const lang of languages) {
  const markdown = fs.readFileSync(path.join(root, `content/rome-2026/${lang}/vatican_guide.md`), 'utf8');
  const ids = [...markdown.matchAll(/img\/vatican-visit-user-photos\/(\d+)\.webp/g)].map(m => m[1]);
  assert.deepEqual(ids, expected, `all source photos appear in order for ${lang}`);
  assert.equal((markdown.match(/<figure class="rome-photo">/g) || []).length, 18, `${lang}: figure count`);
  assert.equal((markdown.match(/<figcaption>/g) || []).length, 18, `${lang}: caption count`);
  for (const id of expected) {
    const image = path.join(root, `img/vatican-visit-user-photos/${id}.webp`);
    assert.ok(fs.statSync(image).size > 0, `${id} optimized photo exists`);
  }
  const html = bundle.window.ROME_ITINERARY_CONTENT[lang];
  assert.ok(html.vatican, `${lang}: rendered Vatican document exists`);
  assert.equal((html.vatican.match(/<figure class="rome-photo">/g) || []).length, 18, `${lang}: rendered figures`);
  assert.equal((html.vatican.match(/<figcaption>/g) || []).length, 18, `${lang}: rendered captions`);
  assert.doesNotMatch(html.vatican, /\$/, `${lang}: raw inline-math delimiters are not shown`);
  assert.match(html.vatican, /7°C/, `${lang}: temperature is rendered as readable text`);
  assert.match(html.vatican, /40 × 35 × 15 cm/, `${lang}: bag dimensions are rendered readably`);
  for (const doc of ['master', 'strike', 'prices', 'metro', 'ancient']) {
    assert.ok(html[doc], `${lang}: existing ${doc} document remains`);
  }
}
const page = fs.readFileSync(path.join(root, 'rome-itinerary.html'), 'utf8');
const controller = fs.readFileSync(path.join(root, 'js/rome-itinerary-page.js'), 'utf8');
const builder = fs.readFileSync(path.join(root, 'tools/build_rome_itinerary_content.py'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
assert.match(page, /id="romeTabVatican"[^>]*data-document="vatican"/);
assert.match(controller, /'ancient', 'vatican'/);
assert.match(builder, /"vatican": "vatican_guide\.md"/);
for (const id of expected) assert.ok(serviceWorker.includes(`img/vatican-visit-user-photos/${id}.webp`), `${id} precached`);
console.log('Vatican guide: four locales, three supplied texts, 18 photos/captions, existing documents, tab and offline assets verified.');
