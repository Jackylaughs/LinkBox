const CACHE_NAME = "LinkBox_v1.3";

const FILES = [
    "./",
    "./index.html",
    "./styles/sanitize.css",
    "./styles/style.css",
    "./app.js",
    "./fonts/MPLUS1Code.ttf"
];

// インストール時にファイルを保存する
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES))
    );
});

// 通信するときは、保存済みのファイルがあればそれを返す
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
});

// 有効になったときに、今の名前以外の保存場所を削除する
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((names) => {
            return Promise.all(
                names
                    .filter((name) => name !== CACHE_NAME)
                    .map((name) => caches.delete(name))
            );
        })
    );
});