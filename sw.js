// SlowTravel Mobile Offline Service Worker (v20261216_ott_v3)
// Guaranteed Offline & Airplane Mode Support for iOS Safari & Android Chrome.

const CACHE_NAME = 'slowtravel-offline-v20261216_ott_v3';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './rome-itinerary.html',
  './css/rome-itinerary.css',
  './js/rome-itinerary-content.js',
  './js/rome-ancient-guide-content.js',
  './js/rome-itinerary-page.js',
  './js/rome-itinerary-ui.js',
  './img/rome-ancient-user-photos/1000345968.webp',
  './img/rome-ancient-user-photos/1000345970.webp',
  './img/rome-ancient-user-photos/1000345972.webp',
  './img/rome-ancient-user-photos/1000345978.webp',
  './img/rome-ancient-user-photos/1000345993.webp',
  './img/rome-ancient-user-photos/1000346019.webp',
  './img/rome-ancient-user-photos/1000346030.webp',
  './img/rome-ancient-user-photos/1000346038.webp',
  './img/rome-ancient-user-photos/1000346047.webp',
  './img/rome-ancient-user-photos/1000346055.webp',
  './img/rome-local-user-photos/1000346726.webp',
  './img/rome-local-user-photos/1000346732.webp',
  './img/rome-local-user-photos/1000346735.webp',
  './img/rome-local-user-photos/1000346752.webp',
  './img/vatican-visit-user-photos/1000346306.webp',
  './img/vatican-visit-user-photos/1000346313.webp',
  './img/vatican-visit-user-photos/1000346323.webp',
  './img/vatican-visit-user-photos/1000346324.webp',
  './img/vatican-visit-user-photos/1000346363.webp',
  './img/vatican-visit-user-photos/1000346370.webp',
  './img/vatican-visit-user-photos/1000346373.webp',
  './img/vatican-visit-user-photos/1000346386.webp',
  './img/vatican-visit-user-photos/1000346389.webp',
  './img/vatican-visit-user-photos/1000346409.webp',
  './img/vatican-visit-user-photos/1000346414.webp',
  './img/vatican-visit-user-photos/1000346424.webp',
  './img/vatican-visit-user-photos/1000346433.webp',
  './img/vatican-visit-user-photos/1000346436.webp',
  './img/vatican-visit-user-photos/1000346437.webp',
  './img/vatican-visit-user-photos/1000346438.webp',
  './img/vatican-visit-user-photos/1000346439.webp',
  './img/vatican-visit-user-photos/1000346440.webp',
  './img/vatican-artworks/1000346393.webp',
  './img/vatican-artworks/1000346463.webp',
  './img/vatican-artworks/1000346464.webp',
  './img/vatican-artworks/1000346465.webp',
  './img/vatican-artworks/1000346467.webp',
  './img/vatican-artworks/1000346468.webp',
  './img/vatican-artworks/1000346469.webp',
  './img/vatican-artworks/1000346470.webp',
  './img/vatican-artworks/1000346471.webp',
  './img/vatican-artworks/1000346472.webp',
  './img/vatican-artworks/1000346473.webp',
  './img/vatican-artworks/1000346474.webp',
  './img/vatican-artworks/1000346475.webp',
  './img/vatican-artworks/1000346480.webp',
  './img/vatican-artworks/1000346481.webp',
  './img/vatican-artworks/1000346482.webp',
  './img/vatican-artworks/1000346483.webp',
  './img/vatican-artworks/1000346484.webp',
  './img/vatican-artworks/1000346486.webp',
  './img/vatican-artworks/1000346516.webp',
  './img/vatican-artworks/1000346525.webp',
  './img/vatican-artworks/1000346529.webp',
  './img/vatican-artworks/1000346552.webp',
  './img/vatican-artworks/1000346557.webp',
  './img/vatican-artworks/1000346561.webp',
  './img/vatican-artworks/1000346562.webp',
  './img/vatican-artworks/1000346563.webp',
  './img/vatican-artworks/1000346564.webp',
  './img/vatican-artworks/1000346583.webp',
  './manifest.json',
  './css/style.css',
  './css/activity-guide.css',
  './css/barcelona-transit-guide.css',
  './css/flamenco-guide.css',
  './css/mobile-first.css',
  './css/guidebook-navigation.css',
  './css/local-food-guide.css',
  './css/europe-taxi-app-guide.css',
  './css/alhambra-visit-review.css',
  './css/europe-country-nightlife.css',
  './css/seville-general-guide.css',
  './css/seville-divino-salvador-photo-guide.css',
  './css/seville-cathedral-photo-guide.css',
  './css/seville-date-itinerary.css',
  './css/europe-intercity-fares.css',
  './css/naples-practical-review.css',
  './css/florence-photo-review.css',
  './css/tuscany-field-guide.css',
  './js/tuscany-field-guide-data.js',
  './js/tuscany-field-guide.js',
  './css/europe-ott-tourism-guide.css',
  './js/europe-ott-tourism-data.js',
  './js/europe-ott-tourism-media.js',
  './js/europe-ott-tourism-guide.js',
  './img/europe-ott-spots/paris-estrapade.jpg',
  './img/europe-ott-spots/paris-boulangerie.jpg',
  './img/europe-ott-spots/paris-terra-nera.jpg',
  './img/europe-ott-spots/paris-valois.jpg',
  './img/europe-ott-spots/italy-perugia.jpg',
  './img/europe-ott-spots/italy-montalcino.jpg',
  './img/europe-ott-spots/italy-civita.jpg',
  './img/europe-ott-spots/germany-sanssouci.jpg',
  './img/europe-ott-spots/germany-frankfurt.jpg',
  './img/europe-ott-spots/germany-berlin-qot.jpg',
  './img/europe-ott-spots/finland-cafe-engel.jpg',
  './img/europe-ott-spots/finland-messenius.jpg',
  './img/europe-ott-spots/finland-bar-chaplin.jpg',
  './img/europe-ott-spots/germany-spree.jpg',
  './img/europe-ott-spots/germany-berlin-dom.jpg',
  './img/europe-ott-spots/czech-prague.jpg',
  './css/florence-nov27-plan.css',
  './css/florence-street-art-safety.css',
  './css/florence-guide-library.css',
  './css/florence-black-friday-shopping.css',
  './js/data.js',
  './js/spanish-market-food-guide.js',
  './js/empanada-photo-guide.js',
  './js/italy-local-food-guide.js',
  './js/barcelona-dining-guide.js',
  './js/activity-guide.js',
  './js/europe-cathedral-history-guide.js',
  './js/europe-detailed-research-additions.js',
  './js/europe-country-nightlife-data.js',
  './js/europe-country-nightlife-guide.js',
  './js/naples-practical-review.js',
  './js/florence-photo-review.js',
  './js/florence-nov27-plan.js',
  './js/florence-street-art-safety.js',
  './js/florence-guide-content.js',
  './js/florence-history-content.js',
  './js/florence-odeon-content.js',
  './js/florence-guide-savings-copy.js',
  './js/florence-guide-odeon-copy.js',
  './js/florence-guide-library.js',
  './img/florence-user-photos/santa-maria-novella-basilica.webp',
  './img/florence-user-photos/santa-maria-novella-square.webp',
  './img/florence-user-photos/odeon-exterior.webp',
  './img/florence-user-photos/odeon-interior-books-1.webp',
  './img/florence-user-photos/odeon-interior-books-2.webp',
  './img/florence-user-photos/odeon-interior-books-3.webp',
  './img/florence-user-photos/odeon-source-photo1-1000344788.webp',
  './img/florence-user-photos/odeon-source-photo2-1000344789.webp',
  './img/florence-user-photos/odeon-fountain-user-1000344792.webp',
  './img/florence-user-photos/odeon-unassigned-1000344787.webp',
  './img/tuscany-field-guide/1000345399.webp',
  './img/tuscany-field-guide/1000345400.webp',
  './img/tuscany-field-guide/1000345410.webp',
  './img/tuscany-field-guide/1000345411.webp',
  './img/tuscany-field-guide/1000345436.webp',
  './img/tuscany-field-guide/1000345443.webp',
  './img/tuscany-field-guide/1000345465.webp',
  './img/tuscany-field-guide/1000345523.webp',
  './img/tuscany-field-guide/1000345524.webp',
  './img/tuscany-field-guide/1000345564.webp',
  './js/florence-black-friday-original.js',
  './js/florence-black-friday-shopping.js',
  './js/europe-electricity-guide.js',
  './js/landmark-history-additions.js',
  './js/flamenco-guide.js',
  './js/barcelona-transit-guide.js',
  './js/spanish-bus-directions.js',
  './js/barcelona-local-guide.js',
  './js/barcelona-day-options.js',
  './js/barcelona-final-day-plan.js',
  './js/barcelona-candidate-options.js',
  './js/europe-taxi-app-guide.js',
  './img/gourmet/barcelona-pan-con-tomate-user.jpg',
  './img/gourmet/barcelona-prawns-user.jpg',
  './img/gourmet/barcelona-jamon-user.jpg',
  './img/gourmet/barcelona-croquetas-user.jpg',
  './img/gourmet/bodega-gongora-01.jpg',
  './img/gourmet/bodega-gongora-02.jpg',
  './img/gourmet/bodega-gongora-03.jpg',
  './img/gourmet/bodega-gongora-04.jpg',
  './img/gourmet/bodega-gongora-05.jpg',
  './img/italy-food/naples-pizza-a-portafoglio.jpg',
  './img/italy-food/florence-schiacciata.jpg',
  './img/italy-food/florence-lampredotto.jpg',
  './img/italy-food/rome-trapizzino.jpg',
  './img/naples-florence-review/castel-dell-ovo-night.webp',
  './img/naples-florence-review/san-martino-daylight-panorama.webp',
  './img/florence-review/uffizi-exterior.webp',
  './img/florence-review/ponte-vecchio-night.webp',
  './img/florence-review/duomo-from-piazzale-michelangelo-night.webp',
  './assets/florence-black-friday/furla.jpg',
  './assets/florence-black-friday/michael-kors.jpg',
  './assets/florence-black-friday/ferragamo.jpg',
  './assets/florence-black-friday/gucci.jpg',
  './assets/florence-black-friday/bottega.jpg',
  './assets/florence-black-friday/ralph-lauren.jpg',
  './assets/florence-black-friday/north-face.jpg',
  './assets/florence-black-friday/nike.jpg',
  './js/practical-place-additions.js',
  './js/ronda-granada-dining-guide.js',
  './js/spain-rice-cordoba-guide.js',
  './js/alhambra-visit-review.js',
  './js/granada-center-review.js',
  './js/granada-malaga-general-guide.js',
  './js/seville-general-guide.js',
  './js/seville-divino-salvador-photo-guide.js',
  './js/seville-cathedral-photo-guide.js',
  './js/seville-date-itinerary.js',
  './js/andalucia-streets-drama-guide.js',
  './img/user-seville-landmarks/avenida-constitucion-20261118.webp',
  './img/user-seville-landmarks/plaza-espana-tower-cropped.webp',
  './img/user-seville-landmarks/casino-exposicion-cropped.webp',
  './img/user-seville-landmarks/palacio-san-telmo.webp',
  './img/user-seville-landmarks/real-fabrica-tabacos.webp',
  './img/user-seville-divino-salvador-review/salvador-2388.webp',
  './img/user-seville-divino-salvador-review/salvador-2390.webp',
  './img/user-seville-divino-salvador-review/salvador-2391.webp',
  './img/user-seville-divino-salvador-review/salvador-2392.webp',
  './img/user-seville-divino-salvador-review/salvador-2393.webp',
  './img/user-seville-divino-salvador-review/salvador-2394.webp',
  './img/user-seville-divino-salvador-review/salvador-2400.webp',
  './img/user-seville-divino-salvador-review/salvador-2401.webp',
  './img/user-seville-divino-salvador-review/salvador-2402.webp',
  './img/user-seville-divino-salvador-review/salvador-2406.webp',
  './img/user-seville-divino-salvador-review/salvador-2407.webp',
  './img/user-seville-divino-salvador-review/salvador-2410.webp',
  './img/user-seville-cathedral-review/cathedral-pier.webp',
  './img/user-seville-cathedral-review/cathedral-vaults.webp',
  './img/user-seville-cathedral-review/cathedral-retablo-mayor.webp',
  './img/user-seville-cathedral-review/cathedral-cervantes-tomb.webp',
  './img/user-seville-cathedral-review/chapel-marcelo-spinola-tomb.webp',
  './img/user-seville-cathedral-review/chapel-dolores-altarpiece.webp',
  './img/user-seville-cathedral-review/sacristia-paintings.webp',
  './img/user-seville-cathedral-review/antecabilido-apelles-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-jesus-in-temple-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-wisdom-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-pentecost-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-coffered-ceiling-pax-vobis.webp',
  './img/user-seville-cathedral-review/antecabilido-coffered-ceiling-view.webp',
  './img/user-seville-cathedral-review/antecabilido-babel-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-babylon-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-moses-aaron-relief.webp',
  './img/user-seville-cathedral-review/antecabilido-haman-relief.webp',
  './js/europe-intercity-fares-guide.js',
  './js/malaga-place-additions.js',
  './img/user-cordoba-san-pablo/sign.jpg',
  './img/user-cordoba-san-pablo/facade.jpg',
  './img/user-cordoba-san-pablo/direction.jpg',
  './js/curated-places-guide.js',
  './js/nerja-dining-guide.js',
  './js/nerja-cave-guide.js',
  './js/travel-diary.js',
  './js/components.js',
  './js/app.js',
  './js/guidebook-navigation.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];
PRECACHE_ASSETS.push(
  './css/florence-uffizi-catalog.css',
  './js/florence-uffizi-catalog-data.js',
  './js/florence-uffizi-catalog.js',
  ...[4823,4824,4825,4826,4827,4828,4829,4830,4831,4832,4833,4834,4835,4836,4837,4842,4843,4844,4845,4847,4850,4851,4852,4853,4854,4855,4856,4860,4861,4862,4863,4864,4865,4866,4867,4868,4869,4870,4874,4875,4876,4877,4878,4879,4880,4881,4884,4885,4886,4887,4889,4890,4891,4892,4893,4894,4923,4924,4925,4926,4929,4930,4934,4935,4936,4937,4938,4942,4943,4947,4948,4949,4952,4953,4954,4955,4956,4957,4958,4959,4960,4961,4964,4965,5008,5009,5011,5012,5013,5014,5015,5016,5017,5018,5020,5021,5022,5023,5024,5025,5026,5027,5028,5031,5032,5033,5034,5035,5037,5038,5039,5040,5041,5042,5043,5044,5045,5046]
    .map(id => `./img/uffizi-upload/100034${id}.webp`)
);

self.addEventListener('install', (event) => {
  // Pre-cache all core assets individually so a failure on one external asset never aborts caching
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_ASSETS.map(async (url) => {
          try {
            const req = new Request(url, { cache: 'reload' });
            const res = await fetch(req);
            if (res && (res.ok || res.type === 'opaque')) {
              await cache.put(req, res);
            }
          } catch (err) {
            console.warn('[SlowTravel SW] Precache item skip/fail:', url, err);
          }
        })
      );
      // Explicitly cache root and index.html relative to registration scope
      try {
        const rootUrl = new URL('./', self.registration.scope).href;
        const indexUrl = new URL('./index.html', self.registration.scope).href;
        const indexRes = await cache.match('./index.html') || await cache.match('./');
        if (indexRes) {
          await cache.put(rootUrl, indexRes.clone());
          await cache.put(indexUrl, indexRes.clone());
        }
      } catch (e) {}
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name.startsWith('slowtravel-offline-') && name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1. Navigation requests (HTML document): Network-first with short timeout and robust offline cache fallback
  if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      (async () => {
        try {
          // Attempt network fetch with 2-second timeout to handle flaky airplane/transit network
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 2000);
          const networkRes = await fetch(req, { signal: controller.signal });
          clearTimeout(timeoutId);

          if (networkRes && networkRes.status === 200) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, resClone);
              cache.put('./index.html', networkRes.clone());
              cache.put('./', networkRes.clone());
            });
            return networkRes;
          }
        } catch (fetchErr) {
          // Network failed (Airplane mode, Subway, Disconnected)
        }

        // Offline Fallback
        const cache = await caches.open(CACHE_NAME);
        const cached = (await cache.match(req, { ignoreSearch: true }))
          || (await cache.match('./index.html', { ignoreSearch: true }))
          || (await cache.match('./', { ignoreSearch: true }))
          || (await cache.match('index.html', { ignoreSearch: true }))
          || (await cache.match(new URL('./index.html', self.registration.scope).href))
          || (await cache.match(self.registration.scope));

        if (cached) return cached;

        // Deep fallback: search any cached HTML
        const keys = await cache.keys();
        for (const k of keys) {
          if (k.url.endsWith('index.html') || k.url === self.registration.scope || k.url.endsWith('/')) {
            const res = await cache.match(k);
            if (res) return res;
          }
        }

        return new Response(
          '<!DOCTYPE html><html><head><meta charset="utf-8"><title>SlowTravel Offline</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:sans-serif;padding:32px;text-align:center;background:#faf8f5;"><h2>✈️ SlowTravel 비행기 모드</h2><p>오프라인 캐시를 준비 중입니다. 온라인 상태에서 한 번 접속하시면 오프라인에서도 모든 일정이 정상 표시됩니다.</p></body></html>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      })()
    );
    return;
  }

  // 2. Ignore non-essential 3rd-party domains (Google Maps embeds, YouTube, etc.)
  if (url.origin !== self.location.origin && !url.hostname.includes('unpkg.com')) {
    return;
  }

  // 3. Static assets: stale-while-revalidate, keeping clean and versioned keys in sync.
  const cleanUrl = req.url.split('?')[0];
  const cachePromise = caches.open(CACHE_NAME);
  const fetchPromise = fetch(req, { cache: 'no-cache' })
    .then(async (networkRes) => {
      if (networkRes && networkRes.status === 200) {
        const cache = await cachePromise;
        await cache.put(cleanUrl, networkRes.clone());
        if (req.url !== cleanUrl) await cache.put(req, networkRes.clone());
      }
      return networkRes;
    })
    .catch(async () => {
      const cache = await cachePromise;
      return (await cache.match(cleanUrl)) || (await cache.match(req));
    });

  // Keep revalidation alive after a cached response has been returned.
  event.waitUntil(fetchPromise.then(() => undefined).catch(() => undefined));
  event.respondWith(
    cachePromise.then(async (cache) => {
      const cachedRes = (await cache.match(cleanUrl)) || (await cache.match(req));
      return cachedRes || fetchPromise;
    })
  );
});
