// Graba la página real cuadro a cuadro (30 fps) en a/seq/*. Uso: node capturar.js <ruta index.html>
const {chromium}=require('playwright'),fs=require('fs');const R=.2,FR=1000/30/R;
(async()=>{const url='file://'+process.argv[2],b=await chromium.launch();
const run=async(n,dur,prep,step)=>{const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.6});
 await p.addInitScript(R=>{const pn=performance.now.bind(performance);const t0=pn();performance.now=()=>t0+(pn()-t0)*R;const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(()=>f(performance.now()))},R);
 const c=await p.context().newCDPSession(p);await c.send('Animation.enable');await c.send('Animation.setPlaybackRate',{playbackRate:prep?1:R});
 await p.route(url,r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(process.argv[2],'utf8').replace('</style>','.demo{display:none!important}html{scroll-behavior:auto!important}'+(prep?'.movil{display:none!important}':'')+'</style>')}));await p.goto(url,{waitUntil:'load'});
 if(prep){await prep(p);await p.waitForTimeout(6000);await c.send('Animation.setPlaybackRate',{playbackRate:R})}
 const d=`a/seq/${n}`;fs.mkdirSync(d,{recursive:true});const N=Math.round(dur*30),t0=Date.now();
 for(let i=0;i<N;i++){await step(p,i/30);const w=t0+i*FR-Date.now();if(w>0)await p.waitForTimeout(w);await p.screenshot({path:`${d}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:86})}
 console.log(n,N,'desfase',Date.now()-t0-N*FR|0,'ms');await p.close()};
const io=x=>x<.5?2*x*x:1-(-2*x+2)**2/2,cl=x=>Math.min(1,Math.max(0,x)),to=(p,y)=>p.evaluate(y=>scrollTo(0,y),y);
const top=(p,s)=>p.evaluate(s=>document.querySelector(s).getBoundingClientRect().top+scrollY,s);
let y1,y2,g;
await Promise.all([
 run('entra',4.9,null,(p,t)=>to(p,io(cl((t-1.7)/3.1))*2150)),
 run('precios',3.2,async p=>{y1=await top(p,'#servicios');await to(p,y1+30)},(p,t)=>Math.abs(t-1.1)<.01?p.evaluate(()=>document.querySelector('#s-sd').click()):0),
 run('equipo',1.6,async p=>{y2=await top(p,'#equipo');await to(p,y2-500);await p.waitForTimeout(300);await to(p,y2+300)},()=>0),
]);await b.close()})()
