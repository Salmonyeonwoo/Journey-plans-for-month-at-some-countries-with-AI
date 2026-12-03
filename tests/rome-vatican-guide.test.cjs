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
const expectedArtworks = [
  '1000346393', '1000346463', '1000346464', '1000346468', '1000346465', '1000346467',
  '1000346469', '1000346470', '1000346471', '1000346472', '1000346473', '1000346474',
  '1000346475', '1000346480', '1000346481', '1000346482', '1000346483', '1000346484',
  '1000346486', '1000346516', '1000346525', '1000346529', '1000346552', '1000346557',
  '1000346561', '1000346562', '1000346563', '1000346564', '1000346583'
];
const bundle = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-itinerary-content.js'), 'utf8'), bundle);
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-ancient-guide-content.js'), 'utf8'), bundle);
for (const lang of languages) {
  const markdown = fs.readFileSync(path.join(root, `content/rome-2026/${lang}/vatican_guide.md`), 'utf8');
  const ids = [...markdown.matchAll(/img\/vatican-visit-user-photos\/(\d+)\.webp/g)].map(m => m[1]);
  assert.deepEqual(ids, expected, `all source photos appear in order for ${lang}`);
  assert.equal((markdown.match(/<figure class="rome-photo">/g) || []).length, 18, `${lang}: figure count`);
  assert.equal((markdown.match(/<figure class="rome-photo">[\s\S]*?<figcaption>/g) || []).length, 18, `${lang}: caption count`);
  for (const id of expected) {
    const image = path.join(root, `img/vatican-visit-user-photos/${id}.webp`);
    assert.ok(fs.statSync(image).size > 0, `${id} optimized photo exists`);
  }
  const html = bundle.window.ROME_ITINERARY_CONTENT[lang];
  assert.ok(html.vatican, `${lang}: rendered Vatican document exists`);
  assert.equal((html.vatican.match(/<figure class="rome-photo">/g) || []).length, 18, `${lang}: rendered figures`);
  assert.equal((html.vatican.match(/<figure class="rome-photo">[\s\S]*?<figcaption>/g) || []).length, 18, `${lang}: rendered captions`);
  const artworkIds = [...markdown.matchAll(/img\/vatican-artworks\/(\d+)\.webp/g)].map(m => m[1]);
  assert.deepEqual(artworkIds, expectedArtworks, `${lang}: all 29 artwork photos appear once in grouped order`);
  assert.equal((markdown.match(/<article class="vatican-artwork-card"/g) || []).length, 27, `${lang}: 27 grouped artwork cards`);
  assert.equal((markdown.match(/<figure class="vatican-artwork-photo">/g) || []).length, 29, `${lang}: 29 uncropped artwork photos`);
  assert.equal((markdown.match(/data-match-status="probable"/g) || []).length, 3, `${lang}: probable IDs remain qualified`);
  assert.equal((markdown.match(/data-match-status="unresolved"/g) || []).length, 8, `${lang}: unresolved IDs remain qualified`);
  assert.match(markdown, /organizza-visita\/consigli-utili\.html/, `${lang}: official Sistine photography rule linked`);
  assert.doesNotMatch(markdown, /img\/vatican-artworks\/[^" ]*sistine/i, `${lang}: no Sistine image is invented`);
  const sistineGuide = markdown.match(/<!-- sistine-artwork-guide:start -->([\s\S]*?)<!-- sistine-artwork-guide:end -->/);
  assert.ok(sistineGuide, `${lang}: text-only Sistine guide exists`);
  assert.equal((sistineGuide[1].match(/^### /gm) || []).length, 5, `${lang}: five concise artwork entries`);
  assert.equal((sistineGuide[1].match(/\]\(https:\/\/www\.museivaticani\.va\//g) || []).length, 5, `${lang}: one official source per artwork`);
  assert.doesNotMatch(sistineGuide[1], /<img\b|!\[|img\/(?:vatican-artworks|vatican-visit-user-photos)\//i, `${lang}: text-only section contains no image`);
  const renderedSistineGuide = html.vatican.match(/<!-- sistine-artwork-guide:start -->([\s\S]*?)<!-- sistine-artwork-guide:end -->/);
  assert.ok(renderedSistineGuide, `${lang}: text-only guide renders`);
  assert.equal((renderedSistineGuide[1].match(/<h3\b/g) || []).length, 5, `${lang}: five rendered artwork entries`);
  assert.equal((renderedSistineGuide[1].match(/href="https:\/\/www\.museivaticani\.va\//g) || []).length, 5, `${lang}: five rendered official links`);
  assert.doesNotMatch(renderedSistineGuide[1], /<img\b/i, `${lang}: rendered Sistine section remains text-only`);
  for (const id of expectedArtworks) {
    const image = path.join(root, `img/vatican-artworks/${id}.webp`);
    assert.ok(fs.statSync(image).size > 0, `${id} optimized artwork photo exists`);
  }
  assert.match(html.vatican, /id="vatican-artworks-review"/, `${lang}: artwork section renders`);
  assert.equal((html.vatican.match(/<article class="vatican-artwork-card"/g) || []).length, 27, `${lang}: rendered artwork cards`);
  assert.equal((html.vatican.match(/<figure class="vatican-artwork-photo">/g) || []).length, 29, `${lang}: rendered artwork photos`);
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
assert.match(page, /id="romeTabLocal"[^>]*data-document="local"/);
assert.match(controller, /'ancient', 'vatican', 'local'/);
assert.match(builder, /"vatican": "vatican_guide\.md"/);
assert.match(builder, /"local": "local_rome_guide\.md"/);
for (const id of expected) assert.ok(serviceWorker.includes(`img/vatican-visit-user-photos/${id}.webp`), `${id} precached`);
for (const id of expectedArtworks) assert.ok(serviceWorker.includes(`img/vatican-artworks/${id}.webp`), `${id} precached`);
assert.match(serviceWorker, /slowtravel-offline-v20261203_local_v1/);
console.log('Vatican guide: four locales, preserved 18 Basilica photos, 29 artwork photos in 27 cards, uncertainty labels, sources, tab and offline assets verified.');
