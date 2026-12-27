/* Komastudy PWA / push v1. No study data or login tokens are cached. */
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('push',e=>{
  let p={};try{p=e.data?.json()||{}}catch(_){}
  const base=self.registration.scope;
  const title=typeof p.title==='string'?p.title.slice(0,100):'Komastudy';
  const body=typeof p.body==='string'?p.body.slice(0,350):'학습 알림을 확인해 주세요.';
  const tag=typeof p.tag==='string'?p.tag.slice(0,120):'komastudy-'+Date.now();
  e.waitUntil(self.registration.showNotification(title,{body,tag,icon:new URL('icon-192.png',base).href,badge:new URL('icon-192.png',base).href,data:{url:base}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const url=self.registration.scope;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const win=windows.find(c=>c.url.startsWith(url));
    if(win){await win.focus();return}
    await self.clients.openWindow(url);
  })());
});
