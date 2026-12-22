// 캐시 이름은 고정값입니다. index.html을 수정해도 이 값을 올릴 필요가 없습니다.
const CACHE_NAME = 'cutting-calc-cache';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './guide.js',
  './oring.js'
];

// 설치: 최초 리소스 캐싱 (오프라인 대비)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS_TO_CACHE.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          }).catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

// 활성화: 이름이 다른 옛 캐시 정리
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      )
    )
  );
  self.clients.claim();
});

// 요청: 네트워크 우선 → 성공하면 캐시 갱신, 실패(오프라인)하면 캐시 사용
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 외부 요청은 브라우저 기본 동작

  event.respondWith(
    fetch(req, { cache: 'no-cache' }) // HTTP 캐시를 거치지 않고 서버에 변경 여부 확인
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then(
          (cached) => cached || caches.match('./index.html')
        )
      )
  );
});
