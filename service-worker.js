const CACHE_NAME = "hokkaido-booklet-v2";
const FILES_TO_CACHE = [
  "./",
  "index.html",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "assets/car_zil_photo22.jpg",
  "assets/66dde45ec9fd5e79239b9a4683ab09f2_49.jpg",
  "assets/ChatGPT_Image_Aug_13_2026_04_35_31_PM.jpg",
  "assets/2506280900080472796603549199545980-600x337.jpg",
  "assets/car_zil_photo07.jpg",
  "assets/car_zil_photo51.jpg",
  "assets/8aa420b3-734d-44fa-a547-7d13aa24d6cd.jpg",
  "assets/ChatGPT_Image_Jun_19_2026_05_32_50_PM.jpg",
  "assets/car_zil_photo01.jpg",
  "assets/car_zil_photo36.jpg",
  "assets/d67189bb21cf2494924778aa88ef0551_34.jpg",
  "assets/car_zil_photo47.jpg",
  "assets/car_zil_photo41.jpg",
  "assets/car_zil_photo18.jpg",
  "assets/2507011248367574978353360047565999-600x337.jpg",
  "assets/car_zil_photo46.jpg",
  "assets/5d31fa48-bb0c-4e1d-8965-a5b8ecbf60f6.jpg",
  "assets/b2f436a6-67d8-4f38-9e48-aabd3b5953aa.jpg",
  "assets/f8b6ffd3-7642-4abf-86d9-dd2b996b7c11.jpg",
  "assets/2506280900168531308805359617363002-600x337.jpg",
  "assets/car_zil_photo14.jpg",
  "assets/car_zil_photo40.jpg",
  "assets/car_zil_photo20.jpg",
  "assets/car_zil_photo19.jpg",
  "assets/ChatGPT_Image_Jun_19_2026_05_47_39_PM.jpg",
  "assets/car_zil_photo04.jpg",
  "assets/car_zil_photo33.jpg",
  "assets/car_zil_photo09.jpg",
  "assets/car_zil_photo13.jpg",
  "assets/16625124-231a-4f8a-9f9c-db3adf0910d1.jpg",
  "assets/car_zil_photo42.jpg",
  "assets/rental_goods_20_20240604163847216001.jpg",
  "assets/img-map_taxi01.jpg",
  "assets/4aabc3e9-ab43-4612-a357-9464521b63db.png",
  "assets/car_zil_photo10.jpg",
  "assets/2508291426523101794201817455611994-600x337.jpg",
  "assets/ChatGPT_Image_Jun_19_2026_05_12_52_PM.jpg",
  "assets/carinside_zil_ja.jpg",
  "assets/car_zil_photo23.jpg",
  "assets/car_zil_photo25.jpg",
  "docs/北海道逍遙遊租車收據01.pdf",
  "docs/北海道逍遙遊露營車租車證.pdf",
  "docs/羊蹄山真狩露營地預約完成.pdf",
  "docs/北海道逍遙遊租車收據02.pdf",
  "docs/南幌溫泉營地預約完成.pdf",
  "docs/羊蹄山自然公園真狩露營場預約書.pdf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        FILES_TO_CACHE.map((url) =>
          cache.add(url).catch((err) => console.warn("cache miss:", url, err))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => cached);
    })
  );
});
