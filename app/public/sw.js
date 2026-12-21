/* AI OFFICE 서비스 워커: 홈 화면 앱 설치용 + PC 꺼졌을 때 안내 */
const OFFLINE = '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>AI OFFICE</title><body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#f5f6fa;color:#1d2230;text-align:center"><div><div style="font-size:42px">💤</div><h2>PC에 연결할 수 없어요</h2><p style="color:#5b6275">PC가 켜져 있고 AI OFFICE 가 실행 중인지 확인해 주세요.<br>밖에서 접속 중이면 주소가 바뀌었을 수 있어요.</p><button onclick="location.reload()" style="height:44px;padding:0 20px;border:0;border-radius:12px;background:#3b5bfd;color:#fff;font-weight:700">다시 시도</button></div>';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
