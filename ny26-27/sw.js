// Scope is the menu directory only. Page loads always use the network so
// existing open-tab updates and authenticated API requests are unaffected.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('push', event => {
  let message
  try { message = event.data?.json() } catch {}
  const asset = name => new URL(name, self.registration.scope).href
  event.waitUntil(self.registration.showNotification(message?.title || 'Новогодний стол', {
    body: message?.body || 'В меню есть обновления',
    icon: asset('icon-192.png'),
    badge: asset('badge.png'),
    lang: 'ru',
    data: message?.target || {},
  }))
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil(openMenu(event.notification.data))
})

async function openMenu(target) {
  const scope = self.registration.scope
  const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  const page = pages.find(client => client.url.startsWith(scope))
  if (page) {
    try {
      await page.focus()
      page.postMessage({ type: 'ny-open', target })
      return
    } catch { /* The tab might already have closed. */ }
  }
  const url = new URL(scope)
  if (target?.dishId) url.hash = new URLSearchParams(target)
  await self.clients.openWindow(url.href)
}
