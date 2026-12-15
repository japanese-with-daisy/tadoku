// 多読ライブラリー offline cache. Pages and pictures are saved at install; audio is saved the first time it plays.
const V='tadoku-9a336108b3';
const PRE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "usagi/", "usagi/index.html", "usagi/img/hero.jpg", "usagi/img/kame.jpg", "usagi/img/kitsune.jpg", "usagi/img/p1.jpg", "usagi/img/p2.jpg", "usagi/img/p3.jpg", "usagi/img/u1.jpg", "usagi/img/u2.jpg", "usagi/img/u3.jpg", "usagi/img/u4.jpg", "usagi/img/usagi.jpg", "gon/", "gon/index.html", "gon/img/g1.jpg", "gon/img/g2.jpg", "gon/img/g3.jpg", "gon/img/g4.jpg", "gon/img/g5.jpg", "gon/img/g6.jpg", "gon/img/g7.jpg", "gon/img/gon.jpg", "gon/img/hero.jpg", "gon/img/hyoju.jpg", "gon/img/kasuke.jpg", "gon/img/okka.jpg", "gon/img/p1.jpg", "gon/img/p2.jpg", "gon/img/p3.jpg", "gon/img/p4.jpg", "gon/img/p6.jpg", "kumo/", "kumo/index.html", "kumo/img/hero.jpg", "kumo/img/k1.jpg", "kumo/img/k2.jpg", "kumo/img/k3.jpg", "kumo/img/k4.jpg", "kumo/img/k5.jpg", "kumo/img/kandata.jpg", "kumo/img/kumo.jpg", "kumo/img/p1.jpg", "kumo/img/p2.jpg", "kumo/img/p3.jpg", "kumo/img/p4.jpg", "kumo/img/shaka.jpg", "chumon/", "chumon/index.html", "chumon/img/bath.jpg", "chumon/img/brick.jpg", "chumon/img/brush.jpg", "chumon/img/c_cat.jpg", "chumon/img/c_dogs.jpg", "chumon/img/c_hunter.jpg", "chumon/img/c_men.jpg", "chumon/img/c_owner.jpg", "chumon/img/cook.jpg", "chumon/img/corridor.jpg", "chumon/img/cream.jpg", "chumon/img/cry.jpg", "chumon/img/cuff.jpg", "chumon/img/dango.jpg", "chumon/img/dogs.jpg", "chumon/img/door.jpg", "chumon/img/double.jpg", "chumon/img/end.jpg", "chumon/img/entrance.jpg", "chumon/img/eyes.jpg", "chumon/img/hero.jpg", "chumon/img/hibi.jpg", "chumon/img/hunt.jpg", "chumon/img/items.jpg", "chumon/img/lost.jpg", "chumon/img/mino.jpg", "chumon/img/perfume.jpg", "chumon/img/safe.jpg", "chumon/img/shiomomi.jpg", "chumon/img/susuki.jpg", "chumon/img/yamadori.jpg", "toshishun/", "toshishun/index.html", "toshishun/img/hero.jpg", "toshishun/img/p1.jpg", "toshishun/img/p2.jpg", "toshishun/img/p3.jpg", "toshishun/img/p4.jpg", "toshishun/img/p5.jpg", "toshishun/img/p6.jpg", "toshishun/img/t1.jpg", "toshishun/img/t2.jpg", "toshishun/img/t3.jpg", "toshishun/img/t4.jpg", "toshishun/img/t5.jpg", "toshishun/img/t6.jpg", "toshishun/img/t7.jpg", "toshishun/img/t8.jpg", "toshishun/img/tekkanshi.jpg", "toshishun/img/toshishun.jpg", "inaka1/", "inaka1/index.html", "inaka1/img/hero.jpg", "inaka1/img/i1.jpg", "inaka1/img/i2.jpg", "inaka1/img/junsa.jpg", "inaka1/img/murabito.jpg", "inaka2/", "inaka2/index.html", "inaka2/img/hero.jpg", "inaka2/img/i3.jpg", "inaka2/img/i4.jpg", "inaka2/img/junsa.jpg", "inaka2/img/murabito.jpg", "inaka3/", "inaka3/index.html", "inaka3/img/hero.jpg", "inaka3/img/i5.jpg", "inaka3/img/i6.jpg", "inaka3/img/junsa.jpg", "inaka3/img/murabito.jpg", "hae/", "hae/index.html", "hae/img/h1.jpg", "hae/img/h2.jpg", "hae/img/h3.jpg", "hae/img/h4.jpg", "hae/img/h5.jpg", "hae/img/hakase.jpg", "hae/img/hero.jpg", "hae/img/joshu.jpg", "oshin/", "oshin/index.html", "oshin/img/haha.jpg", "oshin/img/hero.jpg", "oshin/img/isha.jpg", "oshin/img/o1.jpg", "oshin/img/o2.jpg", "oshin/img/o3.jpg", "oshin/img/o4.jpg", "oshin/img/o5.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='tadoku-audio').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(u.pathname.endsWith('.mp3')){
    // audio: cache-first; handle Range requests from the audio player
    e.respondWith(caches.open('tadoku-audio').then(async c=>{
      let full=await c.match(u.pathname);
      if(!full){ try{ const res=await fetch(u.pathname); if(res.ok){ await c.put(u.pathname,res.clone()); full=res; } else return res; }catch(err){ return fetch(r); } }
      const range=r.headers.get('range'); if(!range) return full.clone();
      const buf=await full.clone().arrayBuffer(); const m=/bytes=(\d*)-(\d*)/.exec(range);
      const s=m[1]?+m[1]:0, en=m[2]?+m[2]:buf.byteLength-1;
      return new Response(buf.slice(s,en+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${s}-${en}/${buf.byteLength}`,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}});
    }));
    return;
  }
  // pages: network first (to get updates), fall back to cache when offline
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)); return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
});
