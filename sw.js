// BICHITO v0.92 — offline shell and deferred audio cache.
const PREFIX='bichito-pwa:'+self.registration.scope+':';
const CACHE=PREFIX+'0.92';
const INDEX=new URL('./index.html',self.registration.scope).href;
const urls=names=>names.map(name=>new URL(name,self.registration.scope).href);
const SHELL=urls(['./index.html','./manifest.webmanifest','./icon-192-v89.png','./icon-512-v89.png']);
const AUDIO=urls(["bichito-audio-01-f9571e8707.mp3", "bichito-audio-02-e8265680bb.mp3", "bichito-audio-03-4bc6a1ed76.mp3", "bichito-audio-04-9d6e044fd9.mp3", "bichito-audio-05-109a2b2c6d.mp3", "bichito-audio-06-1c0a3be198.mp3", "bichito-audio-07-8cb4ef13e7.mp3", "bichito-audio-08-a6d8944e9b.mp3", "bichito-audio-09-6b358e786a.mp3", "bichito-audio-10-ef7bcf0fa4.mp3", "bichito-audio-11-a4ff478a5d.mp3", "bichito-audio-12-e8ac20960c.mp3", "bichito-audio-13-19ae0f1d67.mp3", "bichito-audio-14-f56550a9dd.mp3", "bichito-audio-15-81baf82998.mp3", "bichito-audio-16-012a7462bc.mp3", "bichito-audio-17-1e9904c994.mp3", "bichito-audio-18-aae456555e.mp3", "bichito-audio-19-59e9a34d95.mp3", "bichito-audio-20-b54ef8a664.mp3", "bichito-audio-21-3aaa026439.mp3", "bichito-audio-22-6d36c42e98.mp3"]);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
let warming=null;
async function warmAudio(){
 const c=await caches.open(CACHE);
 let i=0;
 async function worker(){while(i<AUDIO.length){const url=AUDIO[i++];try{if(!await c.match(url)){const r=await fetch(url);if(r.ok&&r.status===200)await c.put(url,r)}}catch{}}}
 await Promise.all([worker(),worker()]);
}
self.addEventListener('message',e=>{if(e.data?.type==='BICHITO_WARM_AUDIO_92'){if(!warming)warming=warmAudio().finally(()=>warming=null);e.waitUntil(warming)}});
async function audioResponse(req){
 const c=await caches.open(CACHE),url=req.url;
 // Fetch the complete audio once to support future offline seeks.
 let r=await c.match(url);
 if(!r){try{const full=await fetch(url);if(full.ok&&full.status===200){await c.put(url,full.clone());r=full}else return fetch(req)}catch{return Response.error()}}
 const range=req.headers.get('range');if(!range)return r;
 const blob=await r.blob(),m=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!m)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
 let a=m[1]?Number(m[1]):Math.max(0,blob.size-Number(m[2])),b=m[1]&&m[2]?Math.min(blob.size-1,Number(m[2])):blob.size-1;
 if(a<0||a>b||a>=blob.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
 const h=new Headers({'Content-Type':r.headers.get('Content-Type')||blob.type||'audio/mpeg','Content-Length':String(b-a+1),'Content-Range':'bytes '+a+'-'+b+'/'+blob.size,'Accept-Ranges':'bytes'});
 return new Response(blob.slice(a,b+1),{status:206,headers:h});
}
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'&&(url.pathname===new URL(self.registration.scope).pathname||url.pathname===new URL(INDEX).pathname)){
 event.respondWith((async()=>{
  const c=await caches.open(CACHE),cached=await c.match(INDEX);
  if(cached)return cached;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
  try{const res=await fetch(req,{cache:'no-cache',signal:controller.signal});return res}
  catch{return Response.error()}finally{clearTimeout(timer)}
 })());return;
 }
 if(AUDIO.includes(url.href)){event.respondWith(audioResponse(req));return}
 if(SHELL.includes(url.href))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(req))||fetch(req)));
});
