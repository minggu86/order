// 밍구네 과일가게 주문서 — 네트워크 패스스루 서비스 워커
// 가격·재고·주문 데이터가 절대 옛날 캐시로 남지 않도록 아무것도 캐시하지 않는다.
// (Cache Storage 저장/조회 없음 · 모든 요청을 그대로 네트워크로 보냄)

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // GET 이외(POST 등)나 http(s)가 아닌 요청은 브라우저 기본 동작 그대로 둔다.
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  event.respondWith(fetch(req));
});
