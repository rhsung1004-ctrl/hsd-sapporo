// 한쑥단 삿포로 투어: 한 번 열면 일정·사진·지도 링크를 오프라인에서도 볼 수 있게 저장해 둠
const V='hsd-v3';
const CORE=["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/cover.jpg", "img/d1-anan.jpg", "img/d1-hama.jpg", "img/d1-yamaokaya.jpg", "img/d1.jpg", "img/d2-aoki.jpg", "img/d2-bridge.jpg", "img/d2-kart.jpg", "img/d2-ramai.jpg", "img/d2.jpg", "img/d3-glass.jpg", "img/d3-letao.jpg", "img/d3-masa.jpg", "img/d3-naruto.jpg", "img/d3-takinami.jpg", "img/d3-tengu.jpg", "img/d3.jpg", "img/d4-arinko.jpg", "img/d4-onsen.jpg", "img/d4-spocha.jpg", "img/d4-sushizen.jpg", "img/d4-takino.jpg", "img/d4-tsubomi.jpg", "img/d4-ureshi.jpg", "img/d4.jpg", "img/d5-bowl.jpg", "img/d5-fish.jpg", "img/d5-garaku.jpg", "img/d5-keyaki.jpg", "img/d5-kinotoya.jpg", "img/d5-suage.jpg", "img/d5.jpg", "img/d6-ichigen.jpg", "img/d6-miso.jpg", "img/d6-shirakaba.jpg", "img/d6-suzuhana.jpg", "img/d6.jpg", "img/a-aqua.jpg", "img/a-jingu.jpg", "img/a-okura.jpg", "img/a-orgel.jpg", "img/a-shiroi.jpg", "img/a-tvtower.jpg", "img/a-zoo.jpg", "img/n-chinese.jpg", "img/n-curry.jpg", "img/n-ikura.jpg", "img/n-jingis1.jpg", "img/n-jingis2.jpg", "img/n-kaisen1.jpg", "img/n-kaisen2.jpg", "img/n-kaiten.jpg", "img/n-kani.jpg", "img/n-nijo.jpg", "img/n-ramen1.jpg", "img/n-ramen3.jpg", "img/n-robata.jpg", "img/n-shabu.jpg", "img/n-soko.jpg", "img/n-sushi1.jpg", "img/n-sushi2.jpg", "img/n-tonkatsu.jpg", "img/n-uni.jpg", "img/n-valhalla.jpg", "img/n-yakiniku1.jpg", "img/n-yakiniku2.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin;
  const lib=(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!same&&!lib)return;
  const fresh=same&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')||u.pathname.endsWith('config.js'));
  if(fresh){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
