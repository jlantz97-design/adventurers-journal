// Adventurer's Journal v0.9.8.1 - network-only, no private data cached.
self.addEventListener('fetch',()=>{});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 if(event.notification.tag?.startsWith('junior-raven-'))event.waitUntil((async()=>{
  const url=new URL('junior.html',self.registration.scope).href;
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const existing=windows.find(c=>c.url===url);
  if(existing){await existing.focus();return;}
  await self.clients.openWindow(url);
 })());
});
