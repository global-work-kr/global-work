self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      new Response(
        '<html lang="ko"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="text-align:center;padding:40px;font-family:sans-serif"><h2>GLOBAL WORK</h2><p>인터넷 연결을 확인해주세요.</p><button onclick="location.reload()">다시 연결</button></body></html>',
        {
          headers: {
            "Content-Type": "text/html; charset=UTF-8"
          }
        }
      )
    )
  );
});
