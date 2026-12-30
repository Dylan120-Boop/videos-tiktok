/* Día 43 hasta que Papingo Maminga me responda: la página de Extinfuego, sin que me la pidan.
   Todo es función de t (segundos): render(t) dibuja el cuadro exacto. Los tiempos salen de palabras.json. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],st=$('#st');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,d)=>cl((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const out=x=>1-(1-x)**4,inn=x=>x**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const el=(p,h)=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstChild;p.append(e);return e};
const C=(e,x,y,s=1,r=0,o=1,ex='')=>{e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) ${ex} rotate(${r}deg) scale(${s})`;e.style.opacity=o};
const golpe=(t,a,d=.3)=>mix(1.6,1,out(P(t,a,d))),ve=(t,a,d=.1)=>P(t,a,d);
const pad=(i,n=3)=>String(i).padStart(n,'0'),T={};
const cap=(n,i)=>`a/seq/${n}/${pad(cl(Math.round(i),0,T[n].N-1))}.jpg`;           /* tomas de la página: 000… */
const ft=(n,N,i)=>`a/seq/${n}/${pad(cl(Math.round(i),0,N-1)+1)}.jpg`;              /* metraje: 001… */
const pend=[];const pon=(im,src)=>{if(im.dataset.s!==src){im.dataset.s=src;im.src=src;pend.push(im.decode().catch(()=>{}))}};
const sacude=(t,a,d=.35,f=9)=>{const k=1-P(t,a,d);return t<a||k<=0?[0,0]:[Math.sin(t*97)*f*k,Math.cos(t*83)*f*k]};
const miles=n=>n>=1000?Math.floor(n/1000)+'.'+pad(n%1000):String(n);
const ICONO=(w,c='')=>`<svg class="c ${c}" viewBox="503 211 100 156" width="${w}" height="${w*1.56}"><path class="fl" d="${LP.fl}" transform="${LP.flT}" fill="none" stroke="#ee252c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/><g class="ds"><path d="${LP.disk}" fill="#ee252c"/><path d="${LP.ring}" fill="#fff"/><path d="${LP.inner}" fill="#ee252c"/></g><path class="hd" d="${LP.hand}" fill="#fff"/></svg>`;
const FUEGO='background:linear-gradient(0deg,#ee252c 6%,#ff7a1a 42%,#ffc914 74%,#fff4c2);-webkit-background-clip:text;background-clip:text;color:transparent';
const FRESA=`<svg viewBox="0 0 100 112"><path d="M50 109C28 101 7 75 9 48c1-15 16-22 41-22s40 7 41 22c2 27-19 53-41 61z" fill="#ff2e63"/><path d="M50 109C33 101 17 80 15 58" fill="none" stroke="#ff6f93" stroke-width="5" stroke-linecap="round"/><g fill="#ffe8a3">${[[30,47],[50,43],[70,47],[38,63],[62,63],[50,79],[29,76],[71,76],[50,95]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.8" ry="4.2"/>`).join('')}</g><path d="M50 36 32 27h12l-7-13 13 8 0-14 6 13 9-8-4 13h13l-17 9z" fill="#2fbf71"/></svg>`;
const E=[];

/* Brasas que suben (título y cierre), humo, nubes de polvo */
const sprite=(stops,n=256)=>{const h=document.createElement('canvas');h.width=h.height=n;const g=h.getContext('2d'),r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([a,c])=>r.addColorStop(a,c));g.fillStyle=r;g.fillRect(0,0,n,n);return h};
const chispa=sprite([[0,'rgba(255,236,180,1)'],[.28,'rgba(255,150,50,.9)'],[1,'rgba(238,37,44,0)']],64);
const humo=sprite([[0,'rgba(150,154,162,.85)'],[.55,'rgba(110,114,124,.45)'],[1,'rgba(90,94,104,0)']]);
const nube=sprite([[0,'rgba(226,228,233,.97)'],[.5,'rgba(234,236,240,.72)'],[1,'rgba(244,245,247,0)']]);
const brasas=(x,t,n=110)=>{x.clearRect(0,0,1080,1920);x.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const v=160+rnd(i+5)*300,per=2100/v,a=(t+rnd(i)*per)%per,px=rnd(i+11)*1080+Math.sin(a*1.9+i)*46,py=2000-a*v,r=5+rnd(i+23)*15*(1-a/per*.6);
  x.globalAlpha=cl(Math.min(a*3,(per-a)/per*1.6))*(.55+.45*Math.sin(t*11+i*1.7));x.drawImage(chispa,px-r,py-r,2*r,2*r)}
 x.globalCompositeOperation='source-over';x.globalAlpha=1};
/* chorro de polvo que entra por la derecha (t0), tapa todo y se abre desde el centro (t1) */
const polvazo=(x,t,t0,t1,cy=960)=>{x.clearRect(0,0,1080,1920);if(t<t0||t>t1+.8)return;const e=out(P(t,t0,.32)),k=P(t,t1,.7);
 for(let i=0;i<64;i++){const fx=rnd(i+2)*1180-50,fy=cy+(rnd(i+6)-.5)*2100,an=Math.atan2(fy-cy,fx-540),r=(240+rnd(i+9)*220)*mix(.35,1,e)*(1+k*.6),d=out(k)*(700+rnd(i+4)*600);
  const px=mix(1400,fx,cl(e*1.15-rnd(i+1)*.15))+Math.cos(an)*d,py=mix(cy,fy,cl(e*1.15-rnd(i+1)*.15))+Math.sin(an)*d;x.globalAlpha=cl(e*1.6)*(1-k)**1.4;x.drawImage(nube,px-r,py-r,2*r,2*r)}
 x.globalAlpha=1};

/* 1. Día 43 hasta que Papingo Maminga me responda */
const NOCHE='radial-gradient(130% 55% at 50% 104%,#6b1508 0,#2a0f14 40%,#0b1222 78%)';
E.push({a:0,b:3.3,build(s){s.style.background=NOCHE;s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d');
 s.d=el(s,'<div class="c ti" style="font-size:170px">Día</div>');s.n=el(s,`<div class="c ti" style="font-size:720px;letter-spacing:-.03em;padding:0 .05em;${FUEGO}">43</div>`);
 s.t=el(s,'<div class="c" style="font:700 64px Archivo;font-stretch:90%">hasta que</div>');
 s.g=el(s,'<div class="c ti" style="font-size:200px;text-align:center;line-height:.9">Papingo<br>Maminga</div>');
 s.r=el(s,'<div class="c ti" style="font-size:120px">me responda</div>')},
 draw(s,t){brasas(s.x,t+4);const k=io(P(t,.98,.42));
  C(s.d,mix(540,360,k),mix(330,388,k),mix(1,.72,k),0,ve(t,0,.08));C(s.n,mix(540,640,k),mix(860,330,k),mix(golpe(t,.3,.32),.36,k),0,ve(t,.3,.06));
  C(s.t,540,640,1,0,ve(t,1.07,.1));C(s.g,540,900,golpe(t,1.41,.3),0,ve(t,1.41,.06));C(s.r,540,1190,golpe(t,2.29,.28),0,ve(t,2.29,.06))}});

/* 2. Haciendo la página del Chico Fresa… algo empieza a oler a quemado… me doy la vuelta */
const resalta=l=>{const o=[],re=/(<!--.*?-->)|(<\/?[a-z0-9]+)|(\/?>)|([a-z-]+)(?==)|("[^"]*"|'[^']*')|(#[0-9a-f]{6}\b)|(--[a-z]+|\b[a-z-]+(?=: ))|\b(const)\b|\b(crearFuego)\b|\b(\d+(?:\.\d+)?)\b/g;let i=0,m;
 while((m=re.exec(l))){if(m.index>i)o.push(['',l.slice(i,m.index)]);o.push([m[1]?'cm':m[2]||m[3]?'tg':m[4]?'at':m[5]?'st':m[6]?'nu':m[7]?'pr':m[8]?'kw':m[9]?'fn':'nu',m[0]]);i=m.index+m[0].length}
 if(i<l.length)o.push(['',l.slice(i)]);return o};
const lineas=c=>c.split('\n').map(resalta),esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const largo=(L,k)=>L.slice(0,k).reduce((a,l)=>a+l.reduce((b,[,x])=>b+x.length,0)+1,0);      /* caracteres de las primeras k líneas */
const pinta=(L,n,cursor)=>{let h='',q=n;for(const ln of L){if(q<0)break;let s='';for(const [c,x] of ln){if(q<=0)break;const v=x.slice(0,q);q-=v.length;s+=c?`<span class="${c}">${esc(v)}</span>`:esc(v)}
 const fin=q>=0&&q<=1&&cursor!==null;h+=`<span class="l">${s}${q<=0||fin?(cursor?'<i class="cur"></i>':''):''}</span>`;q-=1;if(q<0)break}return h};
const LF=lineas(`<!-- chico-fresa / index.html -->
<style>
  :root { --fresa: #ff3d6e; --hoja: #2fbf71; }
  .hero { background: var(--fresa); }
  h1 { font-size: 88px; color: #fff; }
</style>
<header class="cab">
  <img src="img/fresa.svg" alt="Chico Fresa">
</header>
<section class="hero">
  <h1>Chico Fresa</h1>
</section>`),LFn=k=>largo(LF,k),TOTF=LFn(LF.length);
const armaFresa=p=>{const o={};o.ed=el(p,'<div class="ed fresa" style="top:110px;height:790px"><div class="bar"><i></i><i></i><i></i><span>index.html — chico-fresa</span></div><pre></pre></div>');o.pre=$('pre',o.ed);
 o.pv=el(p,`<div class="pv"><div class="bar"><i></i><i></i><i></i><span>Vista previa</span></div><div class="cab">${FRESA}</div><div class="hero"><h1></h1></div></div>`);o.fr=$('.cab svg',o.pv);o.he=$('.hero',o.pv);o.h1=$('h1',o.pv);return o};
const pintaFresa=(o,n,cur)=>{o.pre.innerHTML=pinta(LF,n,cur);o.he.style.background=n>=LFn(4)?'#ff3d6e':'#fff';
 o.fr.style.transform=`scale(${n>=LFn(8)?back(cl((n-LFn(8))/24)):0})`;o.h1.textContent='Chico Fresa'.slice(0,cl(n-LFn(10)-6,0,11))};
E.push({a:3.0,b:8.9,en:'up',build(s){s.style.background='#0b1222';s.w=el(s,'<div style="inset:0"></div>');s.o=armaFresa(s.w);
 s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d');
 s.br=el(s,'<div style="left:0;top:0;width:1080px;height:1920px;background:radial-gradient(90% 40% at 50% 104%,#ff7a1a 0,#ee252c88 40%,#0000 75%)"></div>')},
 draw(s,t){const n=Math.min(TOTF,LFn(3)+Math.floor(cl(t-3.25,0,9)*95));pintaFresa(s.o,n,t<5.7||Math.floor(t*2.4)%2?1:0);
  const g=io(P(t,7.2,1.25)),wh=io(P(t,8.5,.34)),[dx,dy]=t>7.4?[Math.sin(t*61)*4*P(t,7.4,.8),Math.cos(t*47)*4*P(t,7.4,.8)]:[0,0];
  s.w.style.transform=`translate(${dx+g*30-wh*1100}px,${dy}px) scale(${1+g*.05}) rotate(${-g*1.2}deg)`;s.w.style.filter=`brightness(${1-P(t,6.0,2)*.38})${wh>0?` blur(${Math.sin(wh*Math.PI)*22}px)`:''}`;
  const x=s.x;x.clearRect(0,0,1080,1920);for(let i=0;i<70;i++){const tb=5.55+i*.03;if(t<tb)continue;const a=t-tb,px=540+(rnd(i)-.5)*1250+Math.sin(a*1.4+i)*70-wh*900,py=2050-a*(240+rnd(i+9)*300),r=150+a*(170+rnd(i+3)*90);x.globalAlpha=Math.min(1,a/.6)*.5;x.drawImage(humo,px-r,py-r,2*r,2*r)}
  s.br.style.opacity=P(t,6.4,1.2)*(.82+.18*Math.sin(t*37)*Math.sin(t*23))}});

/* 3. ¡Se me estaba quemando la casa! … agarré el extintor */
E.push({a:8.5,b:11.8,en:'whip',build(s){s.im=el(s,'<img class="full">');s.rj=el(s,'<div style="inset:0;background:radial-gradient(75% 60% at 50% 48%,#0000 25%,#ee252c 100%)"></div>');
 s.w=[['¡Se me estaba',150],['quemando',250],['la casa!',300]].map(([x,f])=>el(s,`<div class="c ti" style="font-size:${f}px;color:#fff;text-shadow:0 12px 0 #a90d14,0 0 70px #000c">${x}</div>`));
 s.ex=el(s,'<img class="c" src="a/img/extintor-abc-cut.webp" style="width:600px;filter:drop-shadow(0 40px 60px #000c)">');s.fl=el(s,'<div style="inset:0;background:#fff"></div>')},
 draw(s,t){pon(s.im,ft('fuego',71,(t-8.5)*21.5));const [dx,dy]=sacude(t,8.79,.7,26),[ex,ey]=sacude(t,10.95,.3,12),z=mix(1.2,1.04,out(P(t,8.5,.5)))+P(t,9,2.8)*.08;
  s.im.style.transform=`translate(${dx+ex}px,${dy+ey}px) scale(${z})`;s.rj.style.opacity=.5+.5*Math.sin((t-8.5)*Math.PI*2*2.2);
  const sal=1-P(t,10.3,.2);[[8.79,500],[9.27,720],[9.61,960]].forEach(([a,y],i)=>{const [sx,sy]=sacude(t,a,.3,16);C(s.w[i],540+sx,y+sy,golpe(t,a,.22),[-3,2,-2][i],ve(t,a,.05)*sal)});
  const q=out(P(t,10.5,.45));C(s.ex,mix(1300,700,q)+ex,mix(2150,1220,q)+ey,1,mix(50,-6,q),t>=10.5?1:0);s.fl.style.opacity=P(t,11.6,.1)}});

/* 4. …y cuando se fue el polvo, vi la marca: Extinfuego */
const POLVO=t=>t<12.15?mix(30,62,P(t,11.7,.45)):mix(62,116,P(t,12.15,.45));
E.push({a:11.7,b:14.4,build(s){s.im=el(s,'<img class="full" style="transform-origin:8% 60%">');s.bl=el(s,'<div style="inset:0;background:#f4f5f7"></div>');
 s.lg=el(s,'<img class="c" src="a/img/logo-light.svg" style="width:880px">');s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d');s.fl=el(s,'<div style="inset:0;background:#fff"></div>')},
 draw(s,t){pon(s.im,ft('polvo',117,POLVO(t)));s.im.style.transform=`scale(${1.8+P(t,11.7,1)*.12})`;s.bl.style.opacity=P(t,12.4,.3);s.fl.style.opacity=1-P(t,11.7,.12);
  const x=s.x,k=P(t,12.62,.95);x.clearRect(0,0,1080,1920);
  if(t>=12.4&&k<1)for(let i=0;i<54;i++){const an=rnd(i+3)*6.283,d0=rnd(i+8)*560,v=(.55+rnd(i+1))*io(k),px=540+Math.cos(an)*(d0+v*1000),py=900+Math.sin(an)*(d0*1.5+v*1300),r=230+rnd(i+5)*220;
   x.globalAlpha=P(t,12.4,.25)*(1-io(k));x.drawImage(nube,px-r,py-r,2*r,2*r)}
  x.globalAlpha=1;const m=out(P(t,12.85,1.0));C(s.lg,540,860,mix(1.12,1,m)*(1+(golpe(t,13.95,.25)-1)*.12),0,P(t,12.85,.3));s.lg.style.filter=`blur(${(1-m)*22}px)`}});

/* 5. Los busqué: más de 20 años, en tres ciudades */
E.push({a:14.35,b:19.3,build(s){s.style.background='#f4f5f7';s.lg=el(s,'<img class="c" src="a/img/logo-light.svg" style="width:880px">');
 s.bu=el(s,'<div class="c bus"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span></span><i></i></div>');s.bt=$('span',s.bu);s.bc=$('i',s.bu);
 s.n=el(s,'<div class="c" style="display:flex;align-items:flex-end;gap:24px;color:#ee252c"><b class="ti" style="font-size:410px;width:600px;text-align:right;font-variant-numeric:tabular-nums">+20</b><span class="ti" style="font-size:180px;color:#14213d;padding-bottom:36px">años</span></div>');s.nn=$('b',s.n);
 s.ci=['Santa Cruz','La Paz','Cochabamba'].map(x=>el(s,`<div class="c pill"><svg><use href="#pin"/></svg>${x}</div>`))},
 draw(s,t){const m=io(P(t,14.8,.45));C(s.lg,540,mix(860,300,m),mix(1,.8,m));
  const q='extinfuego';s.bt.textContent=q.slice(0,Math.round(P(t,14.95,.4)*q.length));s.bc.style.opacity=Math.floor(t*4)%2?1:.15;
  const bo=out(P(t,14.9,.3)),bs=io(P(t,15.5,.3));C(s.bu,540,mix(640,600,bs),mix(.7,1,bo)*mix(1,.92,bs),0,bo*(1-bs));
  s.nn.textContent='+'+Math.round(20*out(P(t,15.65,.75)));C(s.n,540,760,golpe(t,15.65,.3),0,ve(t,15.65,.06));
  [[17.06,1080,-1],[17.74,1230,1],[18.31,1380,-1]].forEach(([a,y,d],i)=>{const k=out(P(t,a,.3));C(s.ci[i],540+d*(1-k)*760,y,1,d*-2,ve(t,a,.05))})}});

/* 6. ¿Y página web? No tenían */
E.push({a:19.05,b:20.95,en:'up',build(s){s.style.background='radial-gradient(80% 60% at 50% 40%,#22365f,#14213d 70%)';
 s.n=el(s,'<div class="c nav"><div class="bar"><i></i><i></i><i></i><div class="url"><span></span><i class="cur" style="width:4px;height:42px;background:#ee252c;margin-left:4px"></i></div></div><div class="cu" style="position:relative;height:604px"></div></div>');
 s.u=$('.url span',s.n);s.cu=$('.url .cur',s.n);const b=$('.cu',s.n);
 s.sp=el(b,'<div class="ab" style="left:420px;top:230px;width:100px;height:100px;border-radius:50%;border:12px solid #d8dce3;border-top-color:#ee252c"></div>');
 s.no=el(b,'<div class="ab" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px"><svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#ee252c"/><path d="M33 33 67 67M67 33 33 67" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg><b style="font:900 96px Archivo;font-stretch:66%">Página no encontrada</b></div>')},
 draw(s,t){const q='página web de extinfuego';s.u.textContent=q.slice(0,Math.round(P(t,19.1,.75)*q.length));s.cu.style.opacity=t<19.88?(Math.floor(t*4)%2?1:.2):0;
  const [dx]=sacude(t,20.12,.35,22),wh=io(P(t,20.85,.34));C(s.n,540+dx+wh*1100,780,mix(.86,1,out(P(t,19.05,.35))),0,1);s.n.style.filter=wh>0?`blur(${Math.sin(wh*Math.PI)*22}px)`:'';
  s.sp.style.opacity=t>19.88&&t<20.12?1:0;s.sp.style.transform=`rotate(${t*900}deg)`;s.no.style.opacity=ve(t,20.12,.05);$('svg',s.no).style.transform=`scale(${golpe(t,20.12,.25)})`}});

/* 7. Perdón, Chico Fresa: hoy le toca a Extinfuego */
const LE=lineas(`<!-- extinfuego / index.html -->
<header class="cab">
  <img src="img/logo.svg" alt="Extinfuego">
  <button class="b-cot">Cotizar</button>
</header>
<section class="hero">
  <h1>Al fuego le decimos alto</h1>
  <p>Extintores, hidrantes y servicios:
     recarga, mantenimiento, capacitación.</p>
  <a class="btn-wa" href="https://wa.me/591…">
    Cotizar por WhatsApp</a>
  <canvas id="fuegoHero"></canvas>
</section>`);
E.push({a:20.85,b:23.95,en:'whipL',build(s){s.style.background='#0b1222';s.w=el(s,'<div style="inset:0"></div>');s.o=armaFresa(s.w);
 s.nt=el(s.w,'<div class="c nota">Chico Fresa:<br>mañana sin falta</div>');
 s.e=el(s,'<div style="inset:0"></div>');s.ed=el(s.e,'<div class="ed"><div class="bar"><i></i><i></i><i></i><span>index.html — extinfuego</span></div><pre></pre></div>');s.pre=$('pre',s.ed)},
 draw(s,t){pintaFresa(s.o,TOTF,Math.floor(t*2.4)%2?1:0);C(s.nt,790,600,mix(.4,1,back(P(t,21.23,.3))),7,ve(t,21.23,.05));
  const v=io(P(t,22.07,.42));s.w.style.transform=`translate(${v*1250}px,${v*180}px) rotate(${v*14}deg) scale(${1-v*.25})`;
  const e=io(P(t,22.12,.42));s.e.style.transform=`translateX(${(e-1)*1250}px)`;s.e.style.visibility=t>=22.12?'visible':'hidden';
  s.pre.innerHTML=pinta(LE,Math.floor(cl(t-22.45,0,2)*165),Math.floor(t*2.4)%2?1:0)}});

/* 8. Estudié la marca: no venden solo extintores, tienen tres líneas */
const MURO=[['capacitacion-fuego',235,430,-8],['gpm-llegada',850,400,7],['prueba-descarga',190,1010,6],['tunel-incahuasi',890,990,-6],['hospital-gabinete',290,1530,-4],['equipo-extintores',810,1560,5],['manguera-storz',560,250,3],['extintor-vehicular',560,1760,-3]];
const BANDAS=[['Extintores','#ee252c','#fff','<img src="a/img/extintor-abc-cut.webp" style="height:600px;right:70px;top:30px">'],
 ['Hidrantes','#22365f','#fff','<img src="a/img/p-siamesa.webp" style="width:400px;right:40px;top:150px"><img src="a/img/p-valvula-angular.webp" style="width:200px;right:400px;top:300px">'],
 ['Servicios','#ffc914','#14213d','<img src="a/img/tecnico-cut.webp" style="height:600px;right:40px;top:60px">']];
E.push({a:23.75,b:28.5,en:'diag',build(s){s.style.background='#14213d';
 s.fo=MURO.map(([f])=>el(s,`<div class="c foto" style="width:350px;height:450px"><div style="background-image:url(a/img/${f}.jpg)"></div></div>`));
 s.ti=el(s,'<div class="c ti" style="font-size:210px;text-align:center;background:#ee252c;padding:40px 50px 30px;border-radius:18px;box-shadow:0 30px 70px #0009">Estudié<br>la marca</div>');
 s.n1=el(s,'<div class="c ti" style="font-size:150px">No venden solo</div>');s.n2=el(s,'<div class="c ti" style="font-size:250px;color:#ee252c">extintores</div>');
 s.ba=BANDAS.map(([n,bg,co,im],i)=>el(s,`<div class="ab banda" style="top:${i*640}px;background:${bg};color:${co}"><b class="ti">${n}</b>${im}</div>`))},
 draw(s,t){const fin=io(P(t,25.2,.3));MURO.forEach(([,x,y,r],i)=>{const a=23.82+i*.07,k=out(P(t,a,.45)),dx=x<540?-1:1;C(s.fo[i],mix(x+dx*700,x,k)+dx*fin*500,y,mix(1.3,1,k),r*(2-k),t<25.55?1:0)});
  C(s.ti,540,900,golpe(t,24.32,.3),-2,ve(t,24.32,.06)*(1-P(t,25.25,.2)));
  const o=1-P(t,27.3,.2);C(s.n1,540,820,golpe(t,25.39,.25),0,ve(t,25.39,.05)*o);C(s.n2,540,1020,golpe(t,26.08,.25),-2,ve(t,26.08,.05)*o);
  [26.84,27.14,27.45].forEach((a,i)=>{const k=io(P(t,a,.36)),d=i%2?1:-1;s.ba[i].style.transform=`translateX(${d*(1-k)*1100}px)`;s.ba[i].style.visibility=t>=a?'visible':'hidden'})}});

/* 9. Las tres líneas: extintores, hidrantes (y el túnel), servicios */
const IC={casa:'<path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"/>',auto:'<path d="M3 13.2 5 7.6A2.2 2.2 0 0 1 7 6.2h10a2.2 2.2 0 0 1 2 1.4l2 5.6V18h-2.1a2.4 2.4 0 0 1-4.7 0H9.8a2.4 2.4 0 0 1-4.7 0H3zm3.4-1.1h11.2l-1.3-3.7a.8.8 0 0 0-.8-.5H8.5a.8.8 0 0 0-.8.5z"/>',
 empresa:'<path fill-rule="evenodd" d="M2 21V9.5l6 3.2V9.5l6 3.2V4h7v17zm4-4h2.4v-2.4H6zm5 0h2.4v-2.4H11zm5 0h2.4v-2.4H16z"/>'};
E.push({a:28.15,b:31.5,en:'b1',build(s){s.style.background='#ee252c';s.t=el(s,'<div class="c ti" style="font-size:250px">Extintores</div>');
 s.ex=el(s,'<img class="c" src="a/img/extintor-abc-cut.webp" style="height:1050px;filter:drop-shadow(0 40px 60px #0007)">');
 s.p=[['Casa','casa'],['Auto','auto'],['Empresa','empresa']].map(([n,ic])=>el(s,`<div class="c chip" style="font-size:86px;padding:22px 52px 26px 40px;gap:22px"><svg viewBox="0 0 24 24" style="width:84px;height:84px">${IC[ic]}</svg>${n}</div>`))},
 draw(s,t){const k=io(P(t,28.15,.45)),w=s.t.offsetWidth;C(s.t,mix(64+w*.36,540,k),mix(320,250,k),mix(.72,1,k));
  C(s.ex,mix(869,300,k),mix(330,1110,k),mix(.571,1,k),mix(0,-4,k));
  [[29.43,720],[30.04,940],[30.8,1160]].forEach(([a,y],i)=>{const q=out(P(t,a,.32));C(s.p[i],mix(1450,780,q),y,mix(.7,1,back(P(t,a,.35))),-2,ve(t,a,.05))})}});
E.push({a:31.15,b:34.85,en:'diag',build(s){s.style.background='#14213d';s.t=el(s,'<div class="c ti" style="font-size:250px">Hidrantes</div>');
 s.m=el(s,'<div class="c foto" style="width:440px;height:560px"><div style="background-image:url(a/img/manguera-storz.jpg)"></div></div>');
 s.v1=el(s,'<img class="c" src="a/img/p-valvula-angular.webp" style="width:300px;filter:drop-shadow(0 26px 30px #000a)">');s.v2=el(s,'<img class="c" src="a/img/p-siamesa.webp" style="width:380px;filter:drop-shadow(0 26px 30px #000a)">');
 s.g=el(s,'<div class="c foto" style="width:440px;height:560px"><div style="background-image:url(a/img/hospital-gabinete.jpg)"></div></div>');
 s.l=['Mangueras','Válvulas','Gabinetes'].map(x=>el(s,`<div class="c chip" style="font-size:60px;padding:16px 38px 18px;color:#14213d">${x}</div>`))},
 draw(s,t){C(s.t,540,250,golpe(t,31.26,.3),0,ve(t,31.26,.06));
  let k=out(P(t,32.27,.4));C(s.m,mix(-320,300,k),720,1,mix(-16,-5,k),ve(t,32.27,.05));C(s.l[0],300,1030,mix(.5,1,back(P(t,32.4,.3))),-4,ve(t,32.4,.05));
  k=out(P(t,32.93,.4));C(s.v1,mix(1450,800,k),600,1,mix(30,6,k),ve(t,32.93,.05));C(s.v2,mix(1500,790,k),900,1,mix(-20,-4,k),ve(t,33.0,.05));C(s.l[1],790,1070,mix(.5,1,back(P(t,33.06,.3))),3,ve(t,33.06,.05));
  k=out(P(t,33.54,.4));C(s.g,540,mix(2300,1430,k),1,mix(10,3,k),ve(t,33.54,.05));C(s.l[2],540,1740,mix(.5,1,back(P(t,33.66,.3))),-2,ve(t,33.66,.05))}});
E.push({a:34.4,b:38.55,en:'diag',build(s){s.im=el(s,'<img class="full">');el(s,'<div style="inset:0;background:linear-gradient(#14213df2 0,#14213d99 21%,#0000 40%,#0000 50%,#14213dd9 78%,#14213d 100%)"></div>');
 s.t2=el(s,'<div class="c ti" style="font-size:176px">Túnel Incahuasi</div>');
 s.t3=el(s,'<div class="c" style="font:600 44px Archivo;opacity:.92">Red contra incendios con rociadores</div>');s.t4=el(s,'<div class="c" style="font:800 40px Archivo;color:#ffc914">Entre Santa Cruz y Chuquisaca</div>');
 s.m=el(s,'<div class="c ti" style="font-size:250px;color:#ffc914;text-shadow:0 10px 40px #000a"></div>');
 s.r=el(s,`<svg class="ab" width="900" height="80" viewBox="0 0 900 80" style="left:90px;top:1190px"><path d="M2 60H898" stroke="#fff" stroke-width="7"/>${[...Array(13)].map((_,i)=>`<path d="M${2+i*74.6} ${i%4?34:12}V60" stroke="#fff" stroke-width="6"/>`).join('')}</svg>`)},
 draw(s,t){pon(s.im,ft('tunel',99,(t-34.4)*23.5));s.im.style.transform=`scale(${1.03+P(t,34.4,4.1)*.07})`;
  C(s.t3,540,365,1,0,ve(t,35.22,.2));C(s.t2,540,250,golpe(t,36.36,.32),0,ve(t,36.36,.06));C(s.t4,540,430,1,0,ve(t,36.65,.2));
  const k=out(P(t,36.9,1.25));s.m.textContent=miles(Math.round(1200*k/10)*10)+' m';C(s.m,540,1060,golpe(t,36.9,.28),0,ve(t,36.9,.06));
  s.r.style.clipPath=`inset(0 ${(1-k)*100}% 0 0)`;s.r.style.opacity=ve(t,36.9,.08)}});
const GAUGE='<svg viewBox="0 0 200 200" width="400" height="400"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#14213d" stroke-width="8"/><path d="M36.1 123.3A68 68 0 0 1 61 44.3" fill="none" stroke="#ee252c" stroke-width="16"/><path d="M66 41.1A68 68 0 0 1 134 41.1" fill="none" stroke="#2fbf71" stroke-width="16"/><path d="M139 44.3A68 68 0 0 1 163.9 123.3" fill="none" stroke="#ee252c" stroke-width="16"/><g class="ag"><path d="M100 104V38" stroke="#14213d" stroke-width="7" stroke-linecap="round"/></g><circle cx="100" cy="100" r="12" fill="#14213d"/><text x="100" y="160" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="22" fill="#14213d">PSI</text></svg>';
E.push({a:38.3,b:42.85,en:'up',build(s){s.style.background='#ffc914';s.style.color='#14213d';s.t=el(s,'<div class="c ti" style="font-size:250px">Servicios</div>');
 s.ga=el(s,`<div class="c" style="filter:drop-shadow(0 26px 40px #0004)">${GAUGE}</div>`);s.ag=$('.ag',s.ga);
 s.tc=el(s,'<img class="c" src="a/img/tecnico-cut.webp" style="height:880px;filter:drop-shadow(0 30px 40px #0005)">');
 s.l=['Recarga','Mantenimiento'].map(x=>el(s,`<div class="c chip" style="background:#14213d;color:#fff">${x}</div>`));
 s.fu=el(s,'<div style="inset:0;overflow:hidden"><img class="full"><div style="position:absolute;inset:0;background:linear-gradient(#0000 40%,#000a)"></div></div>');s.fi=$('img',s.fu);
 s.cf=el(s,`<div class="c ti" style="font-size:150px;color:#fff;text-align:center;line-height:.95;text-shadow:0 10px 40px #000c">Capacitación<br>con <span style="${FUEGO};text-shadow:none">fuego real</span></div>`)},
 draw(s,t){C(s.t,540,250,golpe(t,38.51,.3),0,ve(t,38.51,.06));
  const k1=out(P(t,39.47,.35));C(s.ga,mix(-300,290,k1),740,1,0,ve(t,39.47,.05));s.ag.setAttribute('transform',`rotate(${mix(-62,0,io(P(t,39.75,.55)))} 100 100)`);C(s.l[0],290,1010,mix(.5,1,back(P(t,39.6,.3))),-3,ve(t,39.6,.05));
  const k2=out(P(t,40.08,.4));C(s.tc,mix(1450,790,k2),1240,1,0,ve(t,40.08,.05));C(s.l[1],560,1700,mix(.5,1,back(P(t,40.2,.3))),2,ve(t,40.2,.05));
  const r=io(P(t,40.88,.45));s.fu.style.visibility=t>=40.88?'visible':'hidden';s.fu.style.clipPath=`circle(${r*1300}px at 540px 1000px)`;pon(s.fi,ft('fuego',71,(t-40.88)*30));s.fi.style.transform=`scale(${1.15-P(t,40.88,2)*.08})`;
  C(s.cf,540,1060,golpe(t,41.1,.28),-2,ve(t,41.1,.06))}});

/* 10. El rojo, el azul y la mano del logo: al fuego le decimos alto */
E.push({a:42.55,b:50.2,en:'diag',build(s){s.style.background='#14213d';
 s.f1=el(s,'<img class="full" src="a/img/extintor-abc.jpg" style="object-position:50% 70%">');s.f2=el(s,'<img class="full" src="a/img/equipo-extintores.jpg" style="object-position:50% 40%">');
 s.go=el(s,'<div class="c gota"><div class="ab" style="inset:14px;border-radius:50%"></div></div>');s.gi=$('div',s.go);
 s.m1=el(s,'<div class="c mues" style="background:#ee252c"><b>Rojo extintor</b><span>#EE252C</span></div>');
 s.m2=el(s,'<div class="c mues" style="background:#14213d;box-shadow:0 0 0 4px #fff3,0 30px 70px #0007"><b>Azul uniforme</b><span>#14213D</span></div>');
 s.az=el(s,'<div style="inset:0;background:#14213d"></div>');
 s.ic=el(s,ICONO(400));s.fl=$('.fl',s.ic);s.ds=$('.ds',s.ic);s.hd=$('.hd',s.ic);[s.ds,s.hd].forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 50%'});
 s.h1=['Al fuego','le decimos','alto'].map(x=>el(s,`<div class="c ti" style="font-size:250px;transform-origin:0 50%">${x}</div>`));
 s.mano=el(s,'<img class="c" src="a/img/mano-roja.svg" style="width:190px">')},
 draw(s,t){const v1=t<44.4,v2=t>=44.35&&t<46.15;s.f1.style.opacity=v1?1:0;s.f1.style.transform=`scale(${1.12-P(t,42.55,1.8)*.08})`;
  s.f2.style.opacity=v2&&!v1?1:0;s.f2.style.transform=`scale(${1.1-P(t,44.35,1.8)*.07})`;
  const r=t<44.4,gx=r?mix(820,560,io(P(t,42.7,.4))):mix(820,520,io(P(t,44.45,.4))),gy=r?mix(1500,1080,io(P(t,42.7,.4))):mix(1500,1010,io(P(t,44.45,.4)));
  const g1=P(t,43.12,.12),g2=P(t,44.87,.12);C(s.go,gx,gy,r?mix(1,1.15,g1)-g1*.15:mix(1,1.15,g2)-g2*.15,0,t<46.0?ve(t,r?42.7:44.45,.08):0);s.gi.style.background=r?(g1>0?'#ee252c':'#0000'):(g2>0?'#14213d':'#0000');
  const k1=out(P(t,43.2,.35)),k2=out(P(t,44.95,.35)),sube=io(P(t,44.9,.35));C(s.m1,540,mix(2200,1430,k1)-sube*290,1,-2,t>=43.2&&t<46.15?1:0);C(s.m2,540,mix(2200,1450,k2),1,1.5,t>=44.95&&t<46.2?1:0);
  const z=io(P(t,46.0,.38));s.az.style.opacity=t>=46.0?1:0;s.az.style.clipPath=`inset(${mix(1325,0,z)}px ${mix(160,0,z)}px ${mix(470,0,z)}px ${mix(160,0,z)}px round ${mix(24,0,z)}px)`;
  const dib=io(P(t,46.15,.85));s.fl.style.strokeDasharray='1 1';s.fl.style.strokeDashoffset=String(1-dib);
  const mano=P(t,46.97,.85),fuego=P(t,47.9,.75),glow=fuego>0&&fuego<1?1:0;
  s.fl.setAttribute('stroke-width',String(3.4+glow*1.6*(.7+.3*Math.sin(t*40))));s.ic.style.filter=glow?`drop-shadow(0 0 ${26+8*Math.sin(t*33)}px #ff7a1a)`:'none';
  s.ds.style.transform=`scale(${back(P(t,46.55,.45))})`;s.hd.style.transform=`scale(${back(P(t,46.9,.4))*(1+.3*Math.sin(Math.PI*mano))}) rotate(${mano>0&&mano<1?Math.sin(mano*Math.PI*4)*12:0}deg)`;
  const w0=s.h1[2].offsetWidth,MX=70+w0+130,MY=1075,vaY=io(P(t,48.62,.6));s.fl.style.opacity=1-P(t,48.9,.35);C(s.ic,mix(540,MX-7,vaY),mix(820,MY-84,vaY),mix(1,.583,vaY),0,t>=46.0&&t<49.3?1:0);
  [[48.62,640],[48.95,850],[49.41,1060]].forEach(([a,y],i)=>{C(s.h1[i],70,y,i<2?1:golpe(t,a,.22),0,ve(t,a,.06),'translate(50%,0)');s.h1[i].style.left='0px'});
  const pu=t>49.41?1+.18*Math.exp(-(t-49.41)*9)*Math.cos((t-49.41)*30):1;C(s.mano,MX,MY,pu,t>49.41?Math.sin((t-49.41)*16)*12*Math.exp(-(t-49.41)*4):0,t>=49.3?1:0)}});

/* 11. Miré todos sus videos… y los convertí en su página */
const SW=560,K=SW/390,SH=Math.round(844*K),TELX=540,TELY=700;
const telHTML='<div class="tel c"><div class="pa"><img class="s1"><img class="s0"><div class="dedo"><b></b><i></i></div></div><div class="isla"></div></div>';
const AZUL='radial-gradient(70% 50% at 50% 40%,#26407a 0,#14213d 62%,#0d1730 100%)';
const SEG=[['hero',51.98],['tabs',56.45],['manometro',59.0],['cotiza',62.3],['wa',64.65],['notocar',65.65]],TOQUE=68.72;
E.push({a:49.95,b:53.0,en:'circ',build(s){s.style.background=AZUL;s.g=el(s,'<div class="ab" style="left:0;top:0;width:1080px;height:2400px;transform-origin:0 0"></div>');
 s.ti=[...Array(20)].map((_,i)=>el(s.g,i<19?'<div class="ab tile"><img></div>':`<div class="ab tile" style="background:#ee252c;display:grid;place-items:center"><div style="text-align:center"><img src="a/img/mano-roja.svg" style="width:150px;height:150px"><b class="ti" style="display:block;font-size:110px;margin-top:20px">Sus<br>videos</b></div></div>`));
 s.ti.forEach((e,i)=>{e.style.left=(i%4)*272+'px';e.style.top=Math.floor(i/4)*476+'px'});
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel)},
 draw(s,t){const zk=io(P(t,50.0,1.55)),z=mix(1.45,.79,zk),cx=mix(405,540,zk),cy=mix(950,1180,zk);s.g.style.transform=`translate(${540-cx*z}px,${960-cy*z}px) scale(${z})`;
  s.ti.forEach((e,i)=>{const a=49.95+rnd(i+40)*.45,k=out(P(t,a,.35)),j=P(t,51.6+rnd(i+70)*.3,.4),c=io(j);
   const x0=(i%4)*272+131,y0=Math.floor(i/4)*476+233,X=(540-(540-cx*z))/z,Y=(700-(960-cy*z))/z;
   e.style.transform=`translate(${mix(0,X-x0,c)}px,${mix(0,Y-y0,c)}px) scale(${mix(.6,1,k)*mix(1,.12,c)}) rotate(${mix(rnd(i)*10-5,0,k)}deg)`;e.style.opacity=k*(1-P(j,.7,.3));
   if(i<19)pon($('img',e),ft(`m/${pad(i,2)}`,48,((t-49.95)*15+rnd(i)*40)%48))});
  const q=P(t,51.95,.5);C(s.tel,TELX,TELY,mix(.2,1,back(q)),mix(-8,0,out(q)),q>0?1:0);pon(s.s0,cap('hero',(t-SEG[0][1])*30))}});

/* 12. El recorrido: la página real, cuadro a cuadro */
const CAM=[[52.85,540,700,1],[56.3,540,700,1],[56.65,540,760,1.07],[58.85,540,760,1.07],[59.2,540,775,1.1],[62.1,540,775,1.1],[62.45,540,640,1.04],[64.55,540,640,1.04],[64.85,540,700,1],[66.1,540,700,1],[67.3,608,407,1.3],[69.8,608,407,1.3]];
const cam=t=>{let i=0;while(i<CAM.length-1&&t>=CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1]||a;const k=b===a?0:io(P(t,a[0],b[0]-a[0]));return[mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]};
const dedo=(e,n,i)=>{const D=T[n]?.dedo,f=D?.[Math.round(i)];if(!f){e.style.opacity=0;return}let j=Math.round(i),q=0;while(j>0&&D[j]?.[2]){j--;q++}
 e.style.opacity=f[3];e.style.transform=`translate(${f[0]*K}px,${f[1]*K}px)`;const [ii,bb]=[$('i',e),$('b',e)];ii.style.transform=`scale(${f[2]?.8:1})`;ii.style.background=f[2]?'rgba(255,255,255,.82)':'rgba(255,255,255,.5)';
 const r=f[2]?q/30:9;bb.style.opacity=r<.4?1-r/.4:0;bb.style.transform=`scale(${1+r*4})`};
const MSG='Hola Extinfuego, quiero una cotización:\n• 2 x Extintor de polvo químico seco ABC\n• 1 x Extintor de CO₂\n• 1 x Recarga y mantenimiento de extintores\n\nCiudad: Santa Cruz\nNombre: Carlos Rojas';
E.push({a:52.85,b:69.5,build(s){s.style.background=AZUL;
 s.fu=el(s,'<img class="full" style="mix-blend-mode:screen">');s.rj=el(s,'<div style="inset:0;background:radial-gradient(70% 55% at 50% 50%,#0000 35%,#ee252c 100%)"></div>');
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel);s.s1=$('.s1',s.tel);s.de=$('.dedo',s.tel);
 s.wa=el($('.pa',s.tel),`<div class="wa"><div class="cab"><svg width="34" height="34" viewBox="0 0 24 24" style="margin-bottom:16px"><path d="M15 5 8 12l7 7" stroke="#fff" stroke-width="2.6" fill="none"/></svg><div class="av"><img src="a/img/mano-roja.svg" style="width:58px"></div><div><b>Extinfuego</b><small>en línea</small></div></div><div class="msg">${MSG}<span class="h">10:24 <svg width="30" height="18" viewBox="0 0 30 18"><path d="M1 9l5 5L15 3M11 14l1 1L22 3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></span></div><div class="pie"></div></div>`);
 s.msg=$('.msg',s.wa);s.tick=$('.h svg',s.wa)},
 draw(s,t){let i=0;while(i<SEG.length-1&&t>=SEG[i+1][1])i++;const [n,a]=SEG[i],k=i?io(P(t,a,.3)):1,[pn,pa]=SEG[i-1]||SEG[0];
  if(n!=='wa'){pon(s.s0,cap(n,(t-a)*30));dedo(s.de,n,(t-a)*30)}else{pon(s.s0,cap('cotiza',T.cotiza.N-1));s.de.style.opacity=0}
  const ant=pn!=='wa'&&k<1;s.s1.style.visibility=ant?'visible':'hidden';if(ant)pon(s.s1,cap(pn,(a-pa)*30-1));
  s.s0.style.transform=n==='wa'||k>=1?'':`translateY(${(1-k)*SH}px)`;s.s1.style.transform=`translateY(${-k*SH*.35}px)`;s.s1.style.filter=`brightness(${1-k*.5})`;
  const w=t>=64.65&&t<65.95;s.wa.style.visibility=w?'visible':'hidden';s.wa.style.transform=`translateX(${t<65.65?(1-io(P(t,64.65,.3)))*SW:-io(P(t,65.65,.3))*SW}px)`;
  s.msg.style.top='190px';s.msg.style.transform=`scale(${mix(.4,1,back(P(t,64.82,.3)))})`;s.msg.style.transformOrigin='100% 0';s.msg.style.opacity=ve(t,64.82,.05);s.tick.style.color=t>65.25?'#53bdeb':'#8696a0';
  if(n==='notocar'&&t<65.95){s.s0.style.transform=`translateX(${(1-io(P(t,65.65,.3)))*SW}px)`}
  const [cx,cy,cz]=cam(t),[dx,dy]=t>TOQUE?[Math.sin(t*71)*14,Math.cos(t*59)*10]:[0,0];C(s.tel,cx+dx,cy+dy,cz,t>TOQUE?Math.sin(t*23)*1.2:0,1);
  const fu=P(t,TOQUE,.3);s.fu.style.opacity=fu*.9;if(fu>0)pon(s.fu,ft('fuego',71,((t-TOQUE)*30)%71));s.fu.style.transform=`scale(${1.1+fu*.05})`;s.rj.style.opacity=fu*(.55+.45*Math.sin((t-TOQUE)*Math.PI*2*2.2))}});

/* 13. ¿En qué les ayuda? El cliente ya sabe qué extintor necesita, y el pedido les llega armado */
const CK='<svg class="ck" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#25d366"/><path d="M6.5 12.5l3.6 3.6L17.5 8.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
E.push({a:69.15,b:74.6,build(s){s.q=el(s,'<div class="c ti" style="font-size:230px;color:#14213d;text-align:center;line-height:.9">¿En qué<br>les ayuda?</div>');
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel);$('.dedo',s.tel).style.display='none';
 s.ok=el(s,'<div class="c ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>');
 s.ch=el(s,`<div class="c chat"><div class="cab"><div class="av">CR</div><div><b>Carlos Rojas</b><small>en línea</small></div></div><div class="bu"><p>Hola Extinfuego, quiero una cotización:</p>${['2 x Extintor de polvo químico seco ABC','1 x Extintor de CO₂','1 x Recarga y mantenimiento de extintores','Ciudad: Santa Cruz'].map(x=>`<p class="it">${CK}${x}</p>`).join('')}<span class="h">10:24</span></div></div>`);s.it=$$('.it .ck',s.ch);
 s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d')},
 draw(s,t){s.style.background=t<69.42?'transparent':'#f4f5f7';polvazo(s.x,t,69.1,69.4,1000);
  const up=io(P(t,70.3,.4));C(s.q,540,mix(900,260,up),golpe(t,69.4,.25)*mix(1,.6,up),0,ve(t,69.4,.05));
  const k=out(P(t,70.44,.45)),fu=io(P(t,72.6,.4));C(s.tel,mix(540,-420,fu),mix(1700,1000,k),.68,mix(6,0,k),k);pon(s.s0,cap('tabs',0));
  C(s.ok,mix(745,-215,fu),mix(1500,620,k),back(P(t,71.58,.35)),0,ve(t,71.58,.05));
  C(s.ch,mix(1500,540,io(P(t,72.68,.42))),1010,1,0,t>=72.68?1:0);s.it.forEach((e,i)=>{const q=P(t,73.0+i*.2,.2);e.style.opacity=q;e.style.transform=`scale(${back(q)})`})}});

/* 14. Y Papingo Maminga… sigo esperando. Mañana, día 44: el Chico Fresa. Si no se me quema la casa */
const LLAMA='<svg viewBox="-30 -110 60 112" width="120" height="224"><defs><linearGradient id="ll" x2="0" y2="1"><stop stop-color="#fff2a8"/><stop offset=".35" stop-color="#ffc914"/><stop offset=".7" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ee252c"/></linearGradient></defs><path d="M0 0C-24 0-30-22-20-42-14-54-4-60-2-76 2-90-2-100-6-108 10-98 24-80 22-58 28-62 30-70 28-78 36-64 34-40 26-24 20-8 12 0 0 0z" fill="url(#ll)"/></svg>';
E.push({a:74.25,b:82.9,en:'up',build(s){s.style.background=NOCHE;s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d');
 s.n=el(s,'<div class="c ti" style="font-size:200px;text-align:center;line-height:.9">Papingo<br>Maminga</div>');
 s.b=el(s,'<div class="c" style="background:#fff;border-radius:60px;padding:34px 44px;display:flex;gap:20px">'+'<i style="width:30px;height:30px;border-radius:50%;background:#14213d"></i>'.repeat(3)+'</div>');
 s.w=el(s,'<div class="c ti" style="font-size:170px">sigo esperando</div>');
 s.m=el(s,'<div class="c" style="font:700 80px Archivo;font-stretch:90%">Mañana</div>');s.d=el(s,'<div class="c ti" style="font-size:170px">Día</div>');
 s.k=el(s,`<div class="c ti" style="font-size:560px;letter-spacing:-.03em;padding:0 .05em;${FUEGO}">44</div>`);
 s.cf=el(s,`<div class="c fresa-st">${FRESA}<b class="ti">Chico Fresa</b></div>`);
 s.ll=[...Array(6)].map(()=>el(s,`<div class="c" style="filter:drop-shadow(0 0 24px #ff7a1a)">${LLAMA}</div>`));
 s.hu=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.y=s.hu.getContext('2d');
 s.pz=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.z=s.pz.getContext('2d')},
 draw(s,t){brasas(s.x,t);const h=t<77.11;
  C(s.n,540,560,1,0,P(t,74.44,.15)*h);C(s.b,540,860,out(P(t,75.0,.25)),0,(t>75&&t<76.08?1:0));$$('i',s.b).forEach((d,i)=>d.style.opacity=.25+.75*(Math.sin(t*11-i*1.1)>.1));C(s.w,540,860,golpe(t,76.08,.3),0,ve(t,76.08,.06)*h);
  C(s.m,540,300,1,0,ve(t,77.11,.15));C(s.d,540,470,1,0,ve(t,77.72,.1));C(s.k,540,800,mix(1.25,1,out(P(t,77.72,.3))),0,ve(t,77.72,.06));
  const [sx,sy]=sacude(t,80.95,.5,10),cj=mix(.5,1,back(P(t,79.09,.35)));C(s.cf,540+sx,1210+sy,cj,-4,ve(t,79.09,.05));
  /* se quema el sticker… y el polvo lo apaga */const tizne=t>=81.6;s.cf.style.filter=tizne?'grayscale(1) brightness(.42) contrast(1.15)':'none';
  s.ll.forEach((e,i)=>{const g=out(P(t,80.88+i*.045,.28)),f=1+.18*Math.sin(t*19+i*2.1);C(e,250+i*118,1120-(i%2)*30,g*(.8+rnd(i)*.5),Math.sin(t*13+i)*6,t<81.6?g:0,`scale(1,${f})`)});
  const y=s.y;y.clearRect(0,0,1080,1920);if(tizne)for(let i=0;i<14;i++){const a=t-81.6-i*.06;if(a<0)continue;const r=60+a*160;y.globalAlpha=cl(a*2)*.45*(1-P(a,.9,.4));y.drawImage(humo,300+rnd(i)*480-r+Math.sin(a*2+i)*30,1150-a*(260+rnd(i+3)*120)-r,2*r,2*r)}
  y.globalAlpha=1;polvazo(s.z,t,81.3,81.95,1200)}});

/* Subtítulos: cada grupo toma sus palabras, en orden, de palabras.json (texto~n cuenta como n palabras) */
const SUB=`Día *43~3*|hasta que *Papingo Maminga*|me responda.
Estaba haciendo la página|del *Chico Fresa*...
cuando algo empezó|a oler *a quemado.*
Me di la vuelta, y...
¡Se me estaba|*quemando la casa!*
Agarré *el extintor*...
y cuando se fue el polvo,
vi la marca:
*Extinfuego.*
Los busqué.
Más de *20~1 años*,
en *Santa Cruz,*|*La Paz y Cochabamba.*
¿Y *página web?*
*No tenían.*
Perdón, *Chico Fresa:*
hoy le toca|a *Extinfuego.*
Primero,|*estudié la marca.*
No venden|*solo extintores:*
tienen *tres líneas.*
*Extintores,*|para tu casa,
tu auto y tu empresa.
*Hidrantes:*
mangueras, válvulas,|gabinetes...
Hasta hicieron|*la red contra incendios*
de un túnel|de *1.200~2 metros.*
Y *servicios:*
recarga, mantenimiento,
y capacitación|*con fuego real.*
El *rojo*|de sus extintores.
El *azul*|de sus uniformes.
Y el logo:
*una mano,*
adentro *del fuego,*
diciendo: *alto.*
Miré *todos sus videos*...
y los convertí|*en su página.*
Entrás,|y te recibe *el fuego:*
*lo apagás*|con el dedo.
Elegís qué querés proteger,
y te dice|*qué extintor va.*
Movés la aguja|*del manómetro*,
y sabés si el tuyo|*todavía sirve.*
Y armás|*tu cotización:*
les llega directo|*por WhatsApp.*
Ah, y hay un botón|que dice: *no tocar.*
Obvio, *lo toqué.*
¿En qué les ayuda?
El cliente ya sabe|*qué extintor necesita*...
y el pedido|les llega *armado.*
Y *Papingo Maminga*...
*sigo esperando.*
Mañana, *día 44~3:*
el *Chico Fresa.*
Si no se me quema|*la casa.*`.split('\n');
const SIN=[[0,3.25],[8.45,10.5],[13.85,19.05],[23.75,34.45],[36.3,46.0],[48.55,50.0],[69.15,70.4],[74.25,80.4]];
window.TOTAL=82.9;let caps=[];
const listo=(async()=>{const W=await(await fetch('palabras.json')).json();let i=0;const n=x=>x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
 for(const g of SUB){const w=g.replace(/\*/g,'').split(/[ |]+/).filter(Boolean),k=i;w.forEach(x=>{const m=x.match(/~(\d+)/);if(m){i+=+m[1];return}if(n(x)!==n(W[i][0]))console.error('no calza',x,W[i][0]);i++});
  caps.push({a:W[k][1],b:W[i-1][2],h:g.replace(/~\d+/g,'').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\|/g,'<br>')})}
 if(i!==W.length)console.error('sobran',W.length-i);caps.forEach((c,j)=>{const s=caps[j+1]?.a??c.b+.6;c.b=Math.min(s,c.b+.45)});
 for(const n of ['hero','tabs','manometro','cotiza','notocar'])T[n]=await(await fetch(`a/seq/${n}.json`)).json();
 E.forEach((e,j)=>{e.s=el(st,`<div class="sc" style="z-index:${j+1}"></div>`);e.build(e.s);const n=E[j+1];if(n&&n.en)e.b=Math.max(e.b,n.a+.36)});   /* la escena de abajo sigue hasta que la nueva termina de entrar */
 await document.fonts.ready;await Promise.all(['900 40px Archivo','800 40px Archivo','700 40px Archivo','600 40px Archivo','400 40px JB'].map(f=>document.fonts.load(f)));
 const u=new Set();$$('img[src]').forEach(e=>u.add(e.getAttribute('src')));$$('.foto div').forEach(e=>u.add(e.style.backgroundImage.slice(5,-2)));for(let i=0;i<4;i++)u.add(`a/img/g${i}.png`);
 await Promise.all([...u].map(x=>{const m=new Image();m.src=x;(window.kk??=[]).push(m);return m.decode().catch(()=>console.error('no carga',x))}));window.ready=true})();
/* Entradas entre escenas */
const barre=d=>(s,k)=>{s.style.transform=k<1?`translateX(${d*(1-k)*1100}px)`:'';s.style.filter=k>0&&k<1?`blur(${Math.sin(k*Math.PI)*22}px)`:''};
const entra={fade:(s,k)=>s.style.opacity=k,diag:(s,k)=>s.style.clipPath=k<1?`polygon(${mix(130,-40,k)}% 0,130% 0,130% 100%,${mix(170,0,k)}% 100%)`:'',
 up:(s,k)=>s.style.clipPath=k<1?`inset(${(1-k)*100}% 0 0 0)`:'',circ:(s,k)=>s.style.clipPath=k<1?`circle(${k*1250}px at 560px 1075px)`:'',
 whip:barre(1),whipL:barre(-1),b1:(s,k)=>s.style.clipPath=k<1?`inset(0 0 ${(1-k)*1280}px 0)`:''};
window.render=async t=>{pend.length=0;E.forEach(e=>{const v=t>=e.a&&t<e.b;e.s.style.visibility=v?'visible':'hidden';if(v){if(e.en)entra[e.en](e.s,io(P(t,e.a,.34)));e.draw(e.s,t)}});
 const c=SIN.some(([a,b])=>t>=a&&t<b)?null:caps.find(c=>t>=c.a-.04&&t<c.b-.04);const q=$('#cap'),h=c?`<span>${c.h}</span>`:'';if(q.dataset.h!==h){q.dataset.h=h;q.innerHTML=h}
 const f=Math.floor(t*12);$('#gr').style.backgroundImage=`url(a/img/g${f%4}.png)`;$('#gr').style.transform=`scale(${f%2?1:-1},${f%3?1:-1})`;await Promise.all(pend)};
