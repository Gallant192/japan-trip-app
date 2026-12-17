// Offline support: keeps the app itself, and map tiles you've already looked at, on the phone.
const V = "v25";
const SHELL = ["./", "index.html", "app.js", "themes.js", "transit.js", "sync.js", "firebase-config.js", "vendor/leaflet.js", "vendor/leaflet.css", "vendor/maplibre-gl.js", "vendor/maplibre-gl.css", "vendor/leaflet-maplibre-gl.js",
  "tokyo.jpg", "kyoto.jpg", "osaka.jpg", "nara.jpg", "other.jpg", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];
const TILE_MAX = 3000;

self.addEventListener("install", e => {
  e.waitUntil(caches.open("shell-" + V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith("shell-") && k !== "shell-" + V)).map(k => caches.delete(k))))
    .then(() => Promise.all(["tiles"].map(k => caches.delete(k))))   // old CARTO map images
    .then(() => self.clients.claim()));
});

async function trimTiles(c) {
  const ks = await c.keys();
  for (let i = 0; i < ks.length - TILE_MAX; i++) await c.delete(ks[i]);
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  // Street map (OpenFreeMap). Styles and the tile index: network first, so map updates arrive.
  // Tiles, fonts and icons: from the phone if we have them, otherwise download and keep.
  if (u.hostname === "tiles.openfreemap.org") {
    const fresh = u.pathname.startsWith("/styles/") || /^\/planet\/?$/.test(u.pathname);
    e.respondWith(caches.open("map-1").then(async c => {
      if (fresh) {
        try { const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res; }
        catch (err) { const hit = await c.match(r); if (hit) return hit; throw err; }
      }
      const hit = await c.match(r);
      if (hit) return hit;
      const res = await fetch(r);
      if (res.ok) { c.put(r, res.clone()); if (Math.random() < 0.05) trimTiles(c); }
      return res;
    }));
    return;
  }
  // Fonts: keep after first download.
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open("fonts").then(async c => (await c.match(r)) || fetch(r).then(res => { c.put(r, res.clone()); return res; })));
    return;
  }
  // The app's own files: try the network first so updates arrive, fall back to the saved copy offline.
  if (u.origin === location.origin) {
    e.respondWith(fetch(r, { cache: "no-cache" }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open("shell-" + V).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("index.html"))));
  }
});
