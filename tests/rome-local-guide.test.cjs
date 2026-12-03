const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const languages = ['ko', 'en', 'zh', 'ja'];
const shoppingMapLinks = [
  'https://maps.app.goo.gl/Gsbs4cYpWhtJz8Er7',
  'https://maps.app.goo.gl/bR4EzKZiy9RZ2kjJA'
];
const restaurantMapLink = 'https://maps.app.goo.gl/PrmJmucWpphy1B138';
const photos = ['1000346726', '1000346732', '1000346735', '1000346752'];
const menuItems = [
  'Impepata di cozze',
  'Bufalina',
  'Risotto alla crema di scampi',
  'Spaghetti alle vongole in bianco'
];
const busPhrase = 'Scusi, la macchinetta Tap & Go è guasta e non funziona per nessuno. Volevamo pagare con la carta.';
const bundle = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/rome-itinerary-content.js'), 'utf8'), bundle);

for (const lang of languages) {
  const base = path.join(root, `content/rome-2026/${lang}`);
  const local = fs.readFileSync(path.join(base, 'local_rome_guide.md'), 'utf8');
  const master = fs.readFileSync(path.join(base, 'master_schedule.md'), 'utf8');
  const transit = fs.readFileSync(path.join(base, 'metro_transit.md'), 'utf8');

  for (const link of shoppingMapLinks) assert.ok(local.includes(link), `${lang}: shopping map link retained in local notes: ${link}`);
  assert.ok(!local.includes(restaurantMapLink), `${lang}: restaurant map moved out of local notes`);
  assert.doesNotMatch(local, /Mangianapoli/i, `${lang}: restaurant content moved out of local notes`);
  assert.doesNotMatch(local, /Tap\s*&(?:amp;)?\s*Go|MooneyGo|DropTicket|TicketAppy/i, `${lang}: transit troubleshooting moved out of local notes`);
  assert.match(local, /Tigotà|Tigota|Tigot/i, `${lang}: shopping section retained`);
  for (const id of photos) {
    assert.ok(local.includes(`img/rome-local-user-photos/${id}.webp`), `${lang}: photo ${id} remains linked with its guide`);
    assert.ok(fs.statSync(path.join(root, `img/rome-local-user-photos/${id}.webp`)).size > 0, `${id}: optimized image exists`);
  }
  assert.equal((local.match(/<figure class="rome-photo">/g) || []).length, 4, `${lang}: four matched-photo figures remain`);
  assert.doesNotMatch(local, /1000346564/, `${lang}: do not duplicate the already-published Vatican photo`);

  assert.ok(master.includes(restaurantMapLink), `${lang}: restaurant map link in the master restaurant list`);
  assert.match(master, /Mangianapoli/i, `${lang}: Mangianapoli is included in the restaurant guide`);
  for (const item of menuItems) assert.ok(master.includes(item), `${lang}: ${item} remains in the restaurant guide`);
  assert.match(master, /€10|10€/, `${lang}: mussel dish price retained`);
  assert.match(master, /€13|13€/, `${lang}: pizza and risotto prices retained`);
  assert.match(master, /€15|15€/, `${lang}: clam pasta price retained`);

  assert.match(transit, /Tap\s*&(?:amp;)?\s*Go/i, `${lang}: Tap & Go guidance is in the transport guide`);
  for (const app of ['MooneyGo', 'DropTicket', 'TicketAppy']) assert.ok(transit.includes(app), `${lang}: ${app} alternative remains in the transport guide`);
  assert.ok(transit.includes('€1.50'), `${lang}: Roma BIT fare retained in the transport guide`);
  assert.ok(transit.includes(busPhrase), `${lang}: exact Italian inspector phrase retained in the transport guide`);
  assert.match(transit, /Scusi|故障|不具合|作動|오류/i, `${lang}: troubleshooting section is present`);

  const html = bundle.window.ROME_ITINERARY_CONTENT[lang];
  assert.ok(html.local, `${lang}: rendered local guide exists`);
  for (const link of shoppingMapLinks) assert.ok(html.local.includes(link), `${lang}: rendered shopping map link retained`);
  assert.ok(!html.local.includes(restaurantMapLink), `${lang}: restaurant map is not rendered in local guide`);
  assert.equal((html.local.match(/<figure class="rome-photo">/g) || []).length, 4, `${lang}: four photos render`);
  assert.ok(html.master.includes(restaurantMapLink), `${lang}: restaurant map renders in master schedule`);
  assert.ok(html.master.includes('Mangianapoli'), `${lang}: restaurant name renders in master schedule`);
  assert.ok(html.metro.includes('MooneyGo'), `${lang}: troubleshooting renders in transport guide`);
  const renderedTransitText = html.metro.replace(/&amp;/g, '&');
  assert.ok(renderedTransitText.includes(busPhrase), `${lang}: inspector phrase renders in transport guide`);
}

const page = fs.readFileSync(path.join(root, 'rome-itinerary.html'), 'utf8');
const controller = fs.readFileSync(path.join(root, 'js/rome-itinerary-page.js'), 'utf8');
const builder = fs.readFileSync(path.join(root, 'tools/build_rome_itinerary_content.py'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
assert.match(page, /id="romeTabLocal"[^>]*data-document="local"/);
assert.match(controller, /'ancient', 'vatican', 'local'/);
assert.match(builder, /"master": "master_schedule\.md"/);
assert.match(builder, /"metro": "metro_transit\.md"/);
assert.match(builder, /"local": "local_rome_guide\.md"/);
assert.match(serviceWorker, /slowtravel-offline-v20261203_local_v1/);
for (const id of photos) assert.ok(serviceWorker.includes(`img/rome-local-user-photos/${id}.webp`), `${id} precached`);
console.log('Rome guide organization: four locales, Mangianapoli in the master restaurant list, Tap & Go troubleshooting in the transport guide, focused local notes, four Pantheon photos, no duplicate 1000346564.');
