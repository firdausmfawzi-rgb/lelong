// The alerts on the phone (Jay 26/12/2026). This file only shows a message that arrives and opens the page when it is pressed. It keeps
// no copy of any page and never stands between the page and the network (no 'fetch' handler), so the site loads exactly as without it.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json() || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(String(m.t || 'LelongBid Group'), {
    body: String(m.b || ''), tag: 'lelong-' + String(m.g || 'x'), data: { u: String(m.u || '') },
    icon: 'https://lelongbidgroup.com/img/icon-180.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = String((e.notification.data || {}).u || '');
  // only a place on this page: '?alert=new', '?alert=fav' or '#<unit>'
  e.waitUntil(self.clients.openWindow(self.registration.scope + (/^(\?alert=(new|fav)|#[0-9a-f]{16})$/.test(u) ? u : '')));
});
