// Graba la página real de Extinfuego cuadro a cuadro (30 fps) en a/seq/<toma>/ y el dedo en a/seq/<toma>.json.
// Uso: node capturar.js /ruta/a/pixel-demos/extinfuego [toma ...]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const R=.2,FR=1000/30/R,raiz=path.resolve(process.argv[2]||'../../../pixel-demos/extinfuego'),solo=process.argv.slice(3);
const tipos={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp4':'video/mp4'};
const srv=http.createServer((q,r)=>{let f=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';if(!f.startsWith(raiz)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':tipos[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,cl=x=>Math.min(1,Math.max(0,x)),P=(t,a,d)=>cl((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/`;const b=await chromium.launch();
const run=async(n,dur,o,prep,step)=>{if(solo.length&&!solo.includes(n))return;
 const ctx=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dsf||1.5,isMobile:!o.w,hasTouch:!o.w});const p=await ctx.newPage();
 p.on('pageerror',e=>console.log(n,'ERR',e.message));
 await p.addInitScript(R=>{const pn=performance.now.bind(performance);const t0=pn();performance.now=()=>t0+(pn()-t0)*R;const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(()=>f(performance.now()));
  const st=window.setTimeout.bind(window);window.setTimeout=(f,d,...a)=>st(f,(d||0)/R,...a);window.open=()=>null;
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="http"]'))e.preventDefault()},true);
  document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='html{scroll-behavior:auto!important}';document.head.append(s)})},R);
 const c=await ctx.newCDPSession(p);await c.send('Animation.enable');await c.send('Animation.setPlaybackRate',{playbackRate:prep?1:R});
 if(o.antes)await o.antes(p,url);await p.goto(url,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 const x={};if(prep){await prep(p,x);await p.waitForTimeout(o.espera||6000);await c.send('Animation.setPlaybackRate',{playbackRate:R})}
 const d=`a/seq/${n}`;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});const N=Math.round(dur*30),dedo=[];let t0=Date.now();
 for(let i=0;i<N;i++){const f=await step(p,i/30,x);dedo.push(f||null);const w=t0+i*FR-Date.now();if(w>0)await p.waitForTimeout(w);await p.screenshot({path:`${d}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:84})}
 fs.writeFileSync(`a/seq/${n}.json`,JSON.stringify({N,w:o.w||390,h:o.h||844,dedo}));console.log(n,N,'cuadros, desfase',Date.now()-t0-N*FR|0,'ms',x.nota||'');await ctx.close()};
const to=(p,y)=>p.evaluate(y=>scrollTo(0,y),y);
const rect=(p,s)=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height,top:r.top+scrollY}},s);
/* dedo: estado [x,y,presionado,opacidad]; mueve el mouse real a la misma posición */
const dedo=async(p,x,y,d,a,st)=>{await p.mouse.move(x,y);if(d&&!st.d){await p.mouse.down();st.d=1}if(!d&&st.d){await p.mouse.up();st.d=0}return[Math.round(x*10)/10,Math.round(y*10)/10,d?1:0,Math.round(a*100)/100]};
const toque=(t,T)=>t>=T&&t<T+.11;

const tomas=[
 /* 1. Entrás y te recibe el fuego; lo apagás barriendo */
 ()=>run('hero',7.4,{},null,async(p,t,x)=>{x.st??={};if(t>=1.7&&t<2.6)await to(p,io(P(t,1.7,.8))*190);if(t<2.6)return null;
  if(!x.r)x.r=await rect(p,'#fuegoHero');const r=x.r,base=r.y+r.h-6,x0=r.x+r.w*.03,x1=r.x+r.w*.6,T0=2.9;
  if(!x.fin&&t>T0&&(await p.$eval('#pista',e=>e.textContent)).includes('Apagado')){x.fin=t;x.nota=await p.$eval('#pista',e=>e.textContent)}
  const k=t<T0?0:(t-T0)/1.4,px=mix(x0,x1,.5-.5*Math.cos(Math.PI*k)),py=base-30-8*Math.sin(Math.PI*2*k),suelta=x.fin&&t>x.fin+.15,q=suelta?P(t,x.fin+.15,.35):0;
  const a=t<2.8?P(t,2.6,.2):1-q;if(a<=0){if(x.st.d){await p.mouse.up();x.st.d=0}return null}
  return dedo(p,px+q*30,py-q*50,t>=T0&&!suelta,a,x.st)}),
 /* 2. Elegís qué querés proteger */
 ()=>run('tabs',3.3,{},async(p,x)=>{const r=await rect(p,'#proteger .tabs');await to(p,r.top-78);await p.waitForTimeout(400);x.tb=await p.$$eval('#proteger .tab',ts=>ts.map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}))},
  async(p,t,x)=>{x.st??={};const tb=x.tb,pas=[[.35,1],[1.25,2],[2.2,4]];if(t<.12||t>3.05)return null;
   let px=tb[1][0],py=tb[1][1]+70;for(let j=0;j<pas.length;j++){const [T,k]=pas[j],[ax,ay]=j?tb[pas[j-1][1]]:[tb[1][0],tb[1][1]+70],m=io(P(t,T-.42,.34));if(t>=T-.42){px=mix(ax,tb[k][0],m);py=mix(ay,tb[k][1],m)}}
   return dedo(p,px,py+8,pas.some(([T])=>toque(t,T)),P(t,.12,.18)*(1-P(t,2.85,.2)),x.st)}),
 /* 3. Ves sus productos, con fotos reales */
 ()=>run('productos',2.6,{},async(p,x)=>{const r=await rect(p,'#productos h2');x.y0=r.top-80;await to(p,x.y0)},async(p,t,x)=>{await to(p,x.y0+io(P(t,.2,2.2))*1150);return null}),
 /* 4. Movés la aguja del manómetro */
 ()=>run('manometro',3.4,{espera:11000},async(p,x)=>{const r=await rect(p,'#gauge');await to(p,r.top-72);await p.waitForTimeout(300);x.g=await rect(p,'#gauge')},
  async(p,t,x)=>{x.st??={};const g=x.g,cx=g.x+g.w/2,cy=g.y+g.h/2,rr=g.w*.3;if(t<.1||t>3.2)return null;
   const ang=(t<1.25?mix(0,-52,io(P(t,.35,.85))):mix(-52,6,io(P(t,1.75,.75))))*Math.PI/180;
   return dedo(p,cx+rr*Math.sin(ang),cy-rr*Math.cos(ang),t>=.3&&t<2.65,P(t,.1,.15)*(1-P(t,2.75,.3)),x.st)}),
 /* 5. El certificado de bomberos, paso a paso */
 ()=>run('sippci',2.9,{},async(p,x)=>{const r=await rect(p,'#sippci h2');x.y0=r.top-84;await to(p,x.y0)},async(p,t,x)=>{await to(p,x.y0+io(P(t,.25,2.4))*620);return null}),
 /* 6. Armás tu cotización y va por WhatsApp */
 ()=>run('cotiza',2.7,{antes:async(p,url)=>{await p.goto(url);await p.evaluate(()=>localStorage.setItem('ef-cot',JSON.stringify({pqs:2,co2:1,recarga:1})))}},
  async(p,x)=>{const r=await rect(p,'#productos h2');await to(p,r.top-80);await p.waitForTimeout(300);x.fab=await rect(p,'#fab')},
  async(p,t,x)=>{x.st??={};if(t<.05)return null;
   if(t>=.95&&t<1.3)await p.evaluate(k=>{const c=document.querySelector('#cot');c.scrollTop=k*(c.scrollHeight-c.clientHeight)},io(P(t,.95,.3)));
   if(!x.inp&&t>=1.3){x.inp=await rect(p,'#cf input[name=nombre]');x.btn=await rect(p,'#cf button[type=submit]')}
   const nom='Carlos Rojas';if(t>=1.42&&t<1.95){const k=Math.min(nom.length,Math.round(P(t,1.42,.45)*nom.length));const v=await p.$eval('#cf input[name=nombre]',e=>e.value);if(v.length<k)await p.keyboard.type(nom.slice(v.length,k))}
   if(t<.9){const fx=x.fab.x+x.fab.w*.5,fy=x.fab.y+x.fab.h*.5;return dedo(p,fx,fy+(1-io(P(t,.05,.25)))*40,toque(t,.32),P(t,.05,.15)*(1-P(t,.6,.2)),x.st)}
   if(t>=1.25&&t<1.45&&x.inp){return dedo(p,x.inp.x+60,x.inp.y+x.inp.h/2,toque(t,1.33),P(t,1.25,.08),x.st)}
   if(t>=1.95&&x.btn){const a=P(t,1.95,.12)*(1-P(t,2.45,.2));return dedo(p,x.btn.x+x.btn.w*.62,x.btn.y+x.btn.h/2+(1-io(P(t,1.95,.25)))*60,toque(t,2.25),a,x.st)}
   if(x.st.d){await p.mouse.up();x.st.d=0}return null}),
 /* 7. El botón que dice no tocar */
 ()=>run('notocar',5.2,{},async(p,x)=>{const r=await rect(p,'#noTocar');await to(p,r.top-470);await p.waitForTimeout(300);x.b=await rect(p,'#noTocar')},
  async(p,t,x)=>{x.st??={};const b=x.b,bx=b.x+b.w*.5,by=b.y+b.h*.5;if(t<1.25||t>4.4)return null;
   const ap=io(P(t,1.25,.8)),dud=t>2.15&&t<2.9?Math.sin((t-2.15)*14)*9:0,baja=io(P(t,2.9,.14));
   const px=bx+70-ap*40+dud,py=mix(by+260,by+70,ap)-baja*70+P(t,3.2,.5)*120;
   return dedo(p,px,py,toque(t,3.05),P(t,1.25,.2)*(1-P(t,3.35,.4)),x.st)}),
 /* 8. ¿Tus extintores están al día? */
 ()=>run('contacto',3.4,{},async(p,x)=>{const r=await rect(p,'#contacto h2');await to(p,r.top-96);await p.waitForTimeout(300);x.b=await rect(p,'#contacto .btn')},
  async(p,t,x)=>{x.st??={};const b=x.b;if(t<1.7||t>3.3)return null;return dedo(p,b.x+b.w*.7,b.y+b.h*.55+(1-io(P(t,1.7,.4)))*90,toque(t,2.35),P(t,1.7,.15)*(1-P(t,2.8,.3)),x.st)}),
 /* 9. La versión de escritorio */
 ()=>run('escritorio',3.4,{w:1440,h:900,dsf:.75},null,async()=>null),
];
const par=+(process.env.PAR||3);for(let i=0;i<tomas.length;i+=par)await Promise.all(tomas.slice(i,i+par).map(f=>f()));
await b.close();srv.close()})();
