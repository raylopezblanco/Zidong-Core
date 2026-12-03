const CACHE_NAME = 'zidong-v90-home-scale-brand-cleanup';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './Banner%201.jpg',
  './Banner%202.jpg',
  './Banner%20Mundos.jpg',
  './Banner%20Survival.jpg',
  './Banner%20Puzzle.jpg',
  './Banner%20PVP.jpg',
  './Banner%20DayliMission.jpg',
  './Medalla%20Rayo.jpg',
  './cyber_cat.gif',
  './bg-station.jpg',
  './cyberdog.gif',
  './audio.js',
  './oberon-progression.js',
  './certification-data.js',
  './certification-bank.js',
  './certification-engine.js',
  './certification-ui.js',
  './missions-data.js',
  './missions-engine.js',
  './missions-ui.js',
  './navigation.js',
  './mock-data.js',
  './npc-dialogues.js',
  './profile-ui.js',
  './career-mode.js',
  './daily-rewards.js',
  './achievements-data.js',
  './medals-data.js',
  './leaderboard-ui.js',
  './lab-components.js',
  './app.js',
  './academy-curriculum.js',
  './academy-progress.js',
  './academy-engine.js',
  './academy-module.js',
  './Panda%20Shifu.gif',
  './Hanzi%20Tortuga.png',
  './hanzi-swap.js',
  './vs-battle.js',
  './career-mode.js',
  './worlds-data.js',
  './critical-fail.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request).catch(() => res))
  );
});
