/* Extinfuego: cómo hicimos su página. Todo es función de t (segundos): render(t) dibuja el cuadro exacto. */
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
const E=[];

/* 1. Haciendo la página… y empieza a oler a quemado */
const CODIGO=`<!-- extinfuego / index.html -->
<header class="cab">
  <img src="img/logo.svg" alt="Extinfuego">
  <button class="b-cot">Cotizar</button>
</header>
<section class="hero">
  <h1>Al fuego le decimos alto</h1>
  <p>Extintores, recarga, redes contra
     incendio y certificado SIPPCI.</p>
  <a class="btn-wa" href="https://wa.me/591…">
    Cotizar por WhatsApp</a>
  <canvas id="fuegoHero"></canvas>
</section>
<script>
  const fuego = crearFuego(lienzo, {
    llamas: 1100, calor: 0.85,
    apagar: 'de lado a lado'
  });
</script>`;
const resalta=l=>{const o=[],re=/(<!--.*?-->)|(<\/?[a-z0-9]+)|(\/?>)|([a-z-]+)(?==)|("[^"]*"|'[^']*')|\b(const)\b|\b(crearFuego)\b|\b(\d+(?:\.\d+)?)\b/g;let i=0,m;
 while((m=re.exec(l))){if(m.index>i)o.push(['',l.slice(i,m.index)]);o.push([m[1]?'cm':m[2]||m[3]?'tg':m[4]?'at':m[5]?'st':m[6]?'kw':m[7]?'fn':'nu',m[0]]);i=m.index+m[0].length}
 if(i<l.length)o.push(['',l.slice(i)]);return o};
const LINEAS=CODIGO.split('\n').map(resalta),esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const pinta=(n,cursor)=>{let h='',q=n;for(const ln of LINEAS){if(q<0)break;let s='';for(const [c,x] of ln){if(q<=0)break;const v=x.slice(0,q);q-=v.length;s+=c?`<span class="${c}">${esc(v)}</span>`:esc(v)}
 const fin=q>=0&&q<=1&&cursor!==null;h+=`<span class="l">${s}${q<=0||fin?(cursor?'<i class="cur"></i>':''):''}</span>`;q-=1;if(q<0)break}return h};
const PREVIO=LINEAS.slice(0,6).reduce((a,l)=>a+l.reduce((b,[,x])=>b+x.length,0)+1,0);
E.push({a:0,b:5.47,build(s){s.style.background='#070c18';s.ed=el(s,'<div class="ed"><div class="bar"><i></i><i></i><i></i><span>index.html — extinfuego</span></div><pre></pre></div>');s.pre=$('pre',s.ed);
 s.cv=el(s,'<canvas width="1080" height="1920" style="left:0;top:0"></canvas>');s.x=s.cv.getContext('2d');
 const h=document.createElement('canvas');h.width=h.height=256;const g=h.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(150,154,162,.85)');r.addColorStop(.55,'rgba(110,114,124,.45)');r.addColorStop(1,'rgba(90,94,104,0)');g.fillStyle=r;g.fillRect(0,0,256,256);s.spr=h;
 s.br=el(s,'<div style="left:0;top:0;width:1080px;height:1920px;background:radial-gradient(90% 40% at 50% 104%,#ff7a1a 0,#ee252c88 40%,#0000 75%)"></div>')},
 draw(s,t){const n=PREVIO+Math.floor(cl(t-.12,0,2.85)*92),blink=t<3?1:(Math.floor(t*2.4)%2);s.pre.innerHTML=pinta(n,blink?1:0);
  const z=1+io(P(t,2.9,2.6))*.07,[dx,dy]=t>4.4?[Math.sin(t*61)*4*P(t,4.4,.8),Math.cos(t*47)*4*P(t,4.4,.8)]:[0,0];s.ed.style.transform=`translate(${dx}px,${dy}px) scale(${z})`;s.ed.style.filter=`brightness(${1-P(t,3.4,2)*.35})`;
  const x=s.x;x.clearRect(0,0,1080,1920);for(let i=0;i<70;i++){const tb=2.95+i*.034;if(t<tb)continue;const a=t-tb,px=540+(rnd(i)-.5)*1250+Math.sin(a*1.4+i)*70,py=2050-a*(240+rnd(i+9)*300),r=150+a*(170+rnd(i+3)*90);x.globalAlpha=Math.min(1,a/.6)*.5;x.drawImage(s.spr,px-r,py-r,2*r,2*r)}
  s.br.style.opacity=P(t,4.2,1.1)*(.82+.18*Math.sin(t*37)*Math.sin(t*23))}});

/* 2. ¡Se me estaba quemando la casa! */
E.push({a:5.45,b:7.47,build(s){s.im=el(s,'<img class="full">');s.rj=el(s,'<div style="inset:0;background:radial-gradient(75% 60% at 50% 48%,#0000 25%,#ee252c 100%)"></div>');s.fl=el(s,'<div style="inset:0;background:#fff"></div>');
 s.w=['¡Se me','quema','la casa!'].map(x=>el(s,`<div class="c ti" style="font-size:270px;color:#fff;text-shadow:0 12px 0 #a90d14,0 0 70px #000c">${x}</div>`))},
 draw(s,t){pon(s.im,ft('fuego',71,(t-5.45)*30));const [dx,dy]=sacude(t,5.45,.7,26),z=mix(1.2,1.04,out(P(t,5.45,.5)))+P(t,6,1.5)*.06;s.im.style.transform=`translate(${dx}px,${dy}px) scale(${z})`;
  s.rj.style.opacity=.5+.5*Math.sin((t-5.45)*Math.PI*2*2.2);s.fl.style.opacity=1-P(t,5.45,.14);
  [[5.5,520],[6.02,780],[6.64,1040]].forEach(([a,y],i)=>{const [sx,sy]=sacude(t,a,.3,16);C(s.w[i],540+sx,y+sy,golpe(t,a,.22),[-3,2,-2][i],ve(t,a,.05))})}});

/* 3. Menos mal que mi cliente vende extintores */
const POLVO=t=>t<8.7?mix(0,21,(t-7.45)/1.25):t<10.4?mix(21,80,(t-8.7)/1.7):mix(80,116,P(t,10.4,.55));
E.push({a:7.45,b:10.95,build(s){s.im=el(s,'<img class="full">');
 s.tag=el(s,'<div class="c" style="background:#ee252c;color:#fff;font:800 50px Archivo;font-stretch:85%;padding:16px 34px 20px;border-radius:999px;box-shadow:0 16px 34px #0007">Extinfuego al rescate</div>');
 s.fl=el(s,'<div style="inset:0;background:#f4f5f7"></div>')},
 draw(s,t){pon(s.im,ft('polvo',117,POLVO(t)));s.im.style.transform=`scale(${1+P(t,7.45,3.5)*.08})`;
  C(s.tag,700,540,mix(.5,1,back(P(t,8.75,.32))),-3,ve(t,8.75,.06)*(1-P(t,9.85,.25)));s.fl.style.opacity=P(t,10.42,.42)}});

/* 4. Extinfuego: más de 20 años, tres ciudades */
E.push({a:10.6,b:16.25,en:'fade',build(s){s.style.background='#f4f5f7';s.bg=el(s,'<img class="full" style="filter:blur(8px)">');
 s.lg=el(s,'<img class="c" src="a/img/logo-light.svg" style="width:880px">');
 s.n=el(s,'<div class="c" style="display:flex;align-items:flex-end;gap:24px;color:#ee252c"><b class="ti" style="font-size:410px;width:600px;text-align:right;font-variant-numeric:tabular-nums">+20</b><span class="ti" style="font-size:180px;color:#14213d;padding-bottom:36px">años</span></div>');s.nn=$('b',s.n);
 s.ci=['Santa Cruz','La Paz','Cochabamba'].map(x=>el(s,`<div class="c pill"><svg><use href="#pin"/></svg>${x}</div>`))},
 draw(s,t){pon(s.bg,ft('polvo',117,116));s.bg.style.opacity=.75*(1-P(t,10.75,1.5));
  const k=out(P(t,10.72,.7)),m=io(P(t,11.62,.45));C(s.lg,540,mix(830,330,m),mix(1.15,1,k)*mix(1,.8,m),0,k);s.lg.style.filter=`blur(${(1-k)*24}px)`;
  s.nn.textContent='+'+Math.round(20*out(P(t,11.84,.7)));C(s.n,540,800,golpe(t,11.84,.3),0,ve(t,11.84,.06));
  [[13.92,1110,-1],[14.68,1260,1],[15.28,1410,-1]].forEach(([a,y,d],i)=>{const q=out(P(t,a,.3));C(s.ci[i],540+d*(1-q)*760,y,1,d*-2,ve(t,a,.05))})}});

/* 5. El túnel de 1.200 metros */
E.push({a:16.15,b:20.1,en:'diag',build(s){s.im=el(s,'<img class="full">');el(s,'<div style="inset:0;background:linear-gradient(#14213df2 0,#14213d99 21%,#0000 40%,#0000 50%,#14213dd9 78%,#14213d 100%)"></div>');
 s.t2=el(s,'<div class="c ti" style="font-size:176px">Túnel Incahuasi</div>');
 s.t3=el(s,'<div class="c" style="font:600 44px Archivo;opacity:.92">Red contra incendios con rociadores</div>');s.t4=el(s,'<div class="c" style="font:800 40px Archivo;color:#ffc914">Entre Santa Cruz y Chuquisaca</div>');
 s.m=el(s,'<div class="c ti" style="font-size:250px;color:#ffc914;text-shadow:0 10px 40px #000a"></div>');
 s.r=el(s,`<svg class="ab" width="900" height="80" viewBox="0 0 900 80" style="left:90px;top:1190px"><path d="M2 60H898" stroke="#fff" stroke-width="7"/>${[...Array(13)].map((_,i)=>`<path d="M${2+i*74.6} ${i%4?34:12}V60" stroke="#fff" stroke-width="6"/>`).join('')}</svg>`)},
 draw(s,t){pon(s.im,ft('tunel',99,(t-16.2)*30));s.im.style.transform=`scale(${1.03+P(t,16.15,4)*.07})`;
  C(s.t2,540,250,golpe(t,16.3,.32),0,ve(t,16.3,.06));C(s.t3,540,365,1,0,ve(t,16.7,.2));C(s.t4,540,430,1,0,ve(t,17.0,.2));
  const k=out(P(t,18.3,1.3));s.m.textContent=miles(Math.round(1200*k/10)*10)+' m';C(s.m,540,1060,golpe(t,18.3,.28),0,ve(t,18.3,.06));
  s.r.style.clipPath=`inset(0 ${(1-k)*100}% 0 0)`;s.r.style.opacity=ve(t,18.3,.08)}});

/* 6. ¿Y página web? No tenían */
E.push({a:20,b:22.15,en:'up',build(s){s.style.background='radial-gradient(80% 60% at 50% 40%,#22365f,#14213d 70%)';
 s.n=el(s,'<div class="c nav"><div class="bar"><i></i><i></i><i></i><div class="url"><span></span><i class="cur" style="width:4px;height:42px;background:#ee252c;margin-left:4px"></i></div></div><div class="cu" style="position:relative;height:604px"></div></div>');
 s.u=$('.url span',s.n);s.cu=$('.url .cur',s.n);const b=$('.cu',s.n);
 s.sp=el(b,'<div class="ab" style="left:420px;top:230px;width:100px;height:100px;border-radius:50%;border:12px solid #d8dce3;border-top-color:#ee252c"></div>');
 s.no=el(b,'<div class="ab" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px"><svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#ee252c"/><path d="M33 33 67 67M67 33 33 67" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg><b style="font:900 96px Archivo;font-stretch:66%">Página no encontrada</b></div>')},
 draw(s,t){const q='página web de extinfuego';s.u.textContent=q.slice(0,Math.round(P(t,20.05,.8)*q.length));s.cu.style.opacity=t<20.95?(Math.floor(t*4)%2?1:.2):0;
  const [dx]=sacude(t,21.2,.35,22);C(s.n,540+dx,780,mix(.86,1,out(P(t,20,.35))),0,1);s.sp.style.opacity=t>20.95&&t<21.2?1:0;s.sp.style.transform=`rotate(${t*900}deg)`;
  s.no.style.opacity=ve(t,21.2,.05);$('svg',s.no).style.transform=`scale(${golpe(t,21.2,.25)})`}});

/* 7. Estudié la marca: el rojo, el azul y la mano del logo */
const MURO=[['capacitacion-fuego',235,430,-8],['gpm-llegada',850,400,7],['prueba-descarga',190,1010,6],['tunel-incahuasi',890,990,-6],['hospital-gabinete',290,1530,-4],['nosotros-oficina',810,1560,5],['manguera-storz',560,250,3],['extintor-vehicular',560,1760,-3]];
E.push({a:22.05,b:32.7,en:'diag',build(s){s.style.background='#14213d';
 s.fo=MURO.map(([f])=>el(s,`<div class="c foto" style="width:350px;height:450px"><div style="background-image:url(a/img/${f}.jpg)"></div></div>`));
 s.ti=el(s,'<div class="c ti" style="font-size:210px;text-align:center;background:#ee252c;padding:40px 50px 30px;border-radius:18px;box-shadow:0 30px 70px #0009">Estudié<br>la marca</div>');
 s.f1=el(s,'<img class="full" src="a/img/extintor-abc.jpg" style="object-position:50% 70%">');s.f2=el(s,'<img class="full" src="a/img/equipo-extintores.jpg" style="object-position:50% 40%">');
 s.go=el(s,'<div class="c gota"><div class="ab" style="inset:14px;border-radius:50%"></div></div>');s.gi=$('div',s.go);
 s.m1=el(s,'<div class="c mues" style="background:#ee252c"><b>Rojo extintor</b><span>#EE252C</span></div>');
 s.m2=el(s,'<div class="c mues" style="background:#14213d;box-shadow:0 0 0 4px #fff3,0 30px 70px #0007"><b>Azul uniforme</b><span>#14213D</span></div>');
 s.az=el(s,'<div style="inset:0;background:#14213d"></div>');
 s.ic=el(s,ICONO(400));s.fl=$('.fl',s.ic);s.ds=$('.ds',s.ic);s.hd=$('.hd',s.ic);[s.ds,s.hd].forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 50%'});
 s.h1=['Al fuego','le decimos','alto'].map(x=>el(s,`<div class="c ti" style="font-size:250px;transform-origin:0 50%">${x}</div>`));
 s.mano=el(s,'<img class="c" src="a/img/mano-roja.svg" style="width:190px">')},
 draw(s,t){/* a) muro de fotos */const fin=io(P(t,24.0,.3));MURO.forEach(([,x,y,r],i)=>{const a=22.12+i*.07,k=out(P(t,a,.45)),dx=x<540?-1:1;C(s.fo[i],mix(x+dx*700,x,k)+dx*fin*500,y,mix(1.3,1,k),r*(2-k),t<24.35?1:0)});
  C(s.ti,540,900,golpe(t,22.3,.3),-2,ve(t,22.3,.06)*(1-P(t,24.05,.2)));
  /* b) el rojo */const v1=t>=24.15&&t<26.0,v2=t>=25.95&&t<27.75;s.f1.style.opacity=v1?1:0;s.f1.style.transform=`scale(${1.12-P(t,24.15,1.8)*.08})`;
  s.f2.style.opacity=v2?1:0;s.f2.style.transform=`scale(${1.1-P(t,25.95,1.8)*.07})`;
  const gx=t<26?mix(820,560,io(P(t,24.3,.4))):mix(820,520,io(P(t,26.05,.4))),gy=t<26?mix(1500,1080,io(P(t,24.3,.4))):mix(1500,1010,io(P(t,26.05,.4)));
  const g1=P(t,24.72,.12),g2=P(t,26.47,.12);C(s.go,gx,gy,t<26?mix(1,1.15,g1)-g1*.15:mix(1,1.15,g2)-g2*.15,0,(v1||v2)&&t<27.6?ve(t,t<26?24.3:26.05,.08):0);s.gi.style.background=t<26?(g1>0?'#ee252c':'#0000'):(g2>0?'#14213d':'#0000');
  const k1=out(P(t,24.8,.35)),k2=out(P(t,26.55,.35)),sube=io(P(t,26.5,.35));C(s.m1,540,mix(2200,1430,k1)-sube*290,1,-2,t>=24.8&&t<27.75?1:0);C(s.m2,540,mix(2200,1450,k2),1,1.5,t>=26.55&&t<27.8?1:0);
  /* c) el azul llena la pantalla y aparece el logo */const z=io(P(t,27.7,.38));s.az.style.opacity=t>=27.7?1:0;s.az.style.clipPath=`inset(${mix(1325,0,z)}px ${mix(160,0,z)}px ${mix(470,0,z)}px ${mix(160,0,z)}px round ${mix(24,0,z)}px)`;
  const dib=io(P(t,27.9,.95));s.fl.style.strokeDasharray='1 1';s.fl.style.strokeDashoffset=String(1-dib);
  const mano=P(t,29.1,.85),fuego=P(t,30.02,1);const glow=fuego>0&&fuego<1?1:0;
  s.fl.setAttribute('stroke-width',String(3.4+glow*1.6*(.7+.3*Math.sin(t*40))));s.ic.style.filter=glow?`drop-shadow(0 0 ${26+8*Math.sin(t*33)}px #ff7a1a)`:'none';
  s.ds.style.transform=`scale(${back(P(t,28.45,.45))})`;s.hd.style.transform=`scale(${back(P(t,28.75,.4))*(1+.3*Math.sin(Math.PI*mano))}) rotate(${mano>0&&mano<1?Math.sin(mano*Math.PI*4)*12:0}deg)`;
  const w0=s.h1[2].offsetWidth,MX=70+w0+130,MY=1075,vaY=io(P(t,31.05,.6));s.fl.style.opacity=1-P(t,31.3,.4);C(s.ic,mix(540,MX-7,vaY),mix(820,MY-84,vaY),mix(1,.583,vaY),0,t>=27.7&&t<31.86?1:0);
  [[31.08,640],[31.45,850],[32.02,1060]].forEach(([a,y],i)=>{C(s.h1[i],70,y,i<2?1:golpe(t,a,.22),0,ve(t,a,.06),'translate(50%,0)');s.h1[i].style.left='0px'});
  const pu=t>32.02?1+.18*Math.exp(-(t-32.02)*9)*Math.cos((t-32.02)*30):1;C(s.mano,MX,MY,pu,t>32.02?Math.sin((t-32.02)*16)*12*Math.exp(-(t-32.02)*4):0,t>=31.86?1:0)}});

/* 8. Todos los videos que grabamos juntos… convertidos en su página */
const SW=560,K=SW/390,SH=Math.round(844*K),TELX=540,TELY=700;
const telHTML='<div class="tel c"><div class="pa"><img class="s1"><img class="s0"><div class="dedo"><b></b><i></i></div></div><div class="isla"></div></div>';
E.push({a:32.55,b:37,en:'circ',build(s){s.style.background='#0e1830';s.g=el(s,'<div class="ab" style="left:0;top:0;width:1080px;height:2400px;transform-origin:0 0"></div>');
 s.ti=[...Array(20)].map((_,i)=>el(s.g,i<19?'<div class="ab tile"><img></div>':`<div class="ab tile" style="background:#ee252c;display:grid;place-items:center"><div style="text-align:center"><img src="a/img/mano-roja.svg" style="width:150px;height:150px"><b class="ti" style="display:block;font-size:110px;margin-top:20px">19<br>videos</b></div></div>`));
 s.ti.forEach((e,i)=>{e.style.left=(i%4)*272+'px';e.style.top=Math.floor(i/4)*476+'px'});
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel)},
 draw(s,t){const z=t<34.9?mix(2.05,.79,io(P(t,32.6,2.3))):.79,cx=mix(405,540,io(P(t,32.6,2.3))),cy=mix(950,1180,io(P(t,32.6,2.3)));
  s.g.style.transform=`translate(${540-cx*z}px,${960-cy*z}px) scale(${z})`;
  s.ti.forEach((e,i)=>{const a=32.5+rnd(i+40)*.5,k=out(P(t,a,.35)),j=P(t,35.3+rnd(i+70)*.35,.45),c=io(j);
   const x0=(i%4)*272+131,y0=Math.floor(i/4)*476+233,X=(540-(540-cx*z))/z,Y=(700-(960-cy*z))/z;
   e.style.transform=`translate(${mix(0,X-x0,c)}px,${mix(0,Y-y0,c)}px) scale(${mix(.6,1,k)*mix(1,.12,c)}) rotate(${mix(rnd(i)*10-5,0,k)}deg)`;e.style.opacity=k*(1-P(j,.7,.3));
   if(i<19)pon($('img',e),ft(`m/${pad(i,2)}`,48,((t-32.55)*15+rnd(i)*40)%48))});
  const q=P(t,35.75,.55);C(s.tel,TELX,TELY,mix(.2,1,back(q)),mix(-8,0,out(q)),q>0?1:0);pon(s.s0,cap('hero',0))}});

/* 9. El recorrido: la página real, cuadro a cuadro */
const SEG=[['hero',36.9],['tabs',43.35],['productos',46.55],['manometro',49.15],['sippci',52.75],['cotiza',55.65],['wa',58.02],['notocar',59.05]];
const CAM=[[36.9,540,700,1],[43.2,540,700,1],[43.55,540,760,1.07],[46.4,540,760,1.07],[46.7,540,690,.94],[49.0,540,690,.94],[49.4,540,775,1.1],[52.5,540,775,1.1],[52.9,540,700,1],[55.5,540,700,1],[55.9,540,640,1.04],[58,540,640,1.04],[58.3,540,700,1],[59.6,540,700,1],[61.75,540,660,1.08],[63.8,540,660,1.08]];
const cam=t=>{let i=0;while(i<CAM.length-1&&t>=CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1]||a;const k=b===a?0:io(P(t,a[0],b[0]-a[0]));return[mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]};
const dedo=(e,n,i)=>{const D=T[n]?.dedo,f=D?.[Math.round(i)];if(!f){e.style.opacity=0;return}let j=Math.round(i),q=0;while(j>0&&D[j]?.[2]){j--;q++}
 e.style.opacity=f[3];e.style.transform=`translate(${f[0]*K}px,${f[1]*K}px)`;const [ii,bb]=[$('i',e),$('b',e)];ii.style.transform=`scale(${f[2]?.8:1})`;ii.style.background=f[2]?'rgba(255,255,255,.82)':'rgba(255,255,255,.5)';
 const r=f[2]?q/30:9;bb.style.opacity=r<.4?1-r/.4:0;bb.style.transform=`scale(${1+r*4})`};
const MSG='Hola Extinfuego, quiero una cotización:\n• 2 x Extintor de polvo químico seco ABC\n• 1 x Extintor de CO₂\n• 1 x Recarga y mantenimiento de extintores\n\nCiudad: Santa Cruz\nNombre: Carlos Rojas';
const SALEN=[['p-valvula-angular.webp',190,520,-10,47.15],['p-siamesa.webp',905,690,8,47.45],['p-piton-regulable.webp',185,1080,7,47.75],['extintor-abc-cut.webp',915,1150,-6,48.05]];
E.push({a:36.88,b:63.75,build(s){s.style.background='radial-gradient(70% 50% at 50% 40%,#26407a 0,#14213d 62%,#0d1730 100%)';
 s.fu=el(s,'<img class="full" style="mix-blend-mode:screen">');s.rj=el(s,'<div style="inset:0;background:radial-gradient(70% 55% at 50% 50%,#0000 35%,#ee252c 100%)"></div>');
 s.sa=SALEN.map(([f])=>el(s,`<img class="c" src="a/img/${f}" style="width:330px;filter:drop-shadow(0 26px 30px #000a)">`));
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel);s.s1=$('.s1',s.tel);s.de=$('.dedo',s.tel);
 s.wa=el($('.pa',s.tel),`<div class="wa"><div class="cab"><svg width="34" height="34" viewBox="0 0 24 24" style="margin-bottom:16px"><path d="M15 5 8 12l7 7" stroke="#fff" stroke-width="2.6" fill="none"/></svg><div class="av"><img src="a/img/mano-roja.svg" style="width:58px"></div><div><b>Extinfuego</b><small>en línea</small></div></div><div class="msg">${MSG}<span class="h">10:24 <svg width="30" height="18" viewBox="0 0 30 18"><path d="M1 9l5 5L15 3M11 14l1 1L22 3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></span></div><div class="pie"></div></div>`);
 s.msg=$('.msg',s.wa);s.tick=$('.h svg',s.wa)},
 draw(s,t){let i=0;while(i<SEG.length-1&&t>=SEG[i+1][1])i++;const [n,a]=SEG[i],k=i?io(P(t,a,.3)):1,[pn,pa]=SEG[i-1]||SEG[0];
  if(n!=='wa'){pon(s.s0,cap(n,(t-a)*30));dedo(s.de,n,(t-a)*30)}else{pon(s.s0,cap('cotiza',T.cotiza.N-1));s.de.style.opacity=0}
  const ant=pn!=='wa'&&k<1;s.s1.style.visibility=ant?'visible':'hidden';if(ant)pon(s.s1,cap(pn,(a-pa)*30-1));
  s.s0.style.transform=n==='wa'||k>=1?'':`translateY(${(1-k)*SH}px)`;s.s1.style.transform=`translateY(${-k*SH*.35}px)`;s.s1.style.filter=`brightness(${1-k*.5})`;
  const w=t>=58.02&&t<59.35;s.wa.style.visibility=w?'visible':'hidden';s.wa.style.transform=`translateX(${t<59.05?(1-io(P(t,58.02,.3)))*SW:-io(P(t,59.05,.3))*SW}px)`;
  s.msg.style.top='190px';s.msg.style.transform=`scale(${mix(.4,1,back(P(t,58.18,.3)))})`;s.msg.style.transformOrigin='100% 0';s.msg.style.opacity=ve(t,58.18,.05);s.tick.style.color=t>58.62?'#53bdeb':'#8696a0';
  if(n==='notocar'&&t<59.35){s.s0.style.transform=`translateX(${(1-io(P(t,59.05,.3)))*SW}px)`}
  SALEN.forEach(([,x,y,r,a0],j)=>{const q=out(P(t,a0,.42)),f=P(t,48.95,.3);C(s.sa[j],mix(540,x,q),mix(760,y,q)+f*40,mix(.3,1,q)*(1-f*.3),r*q,(t>=a0&&t<49.3?1:0)*(1-f))});
  const [cx,cy,cz]=cam(t),[dx,dy]=t>62.12?[Math.sin(t*71)*14,Math.cos(t*59)*10]:[0,0];C(s.tel,cx+dx,cy+dy,cz,t>62.12?Math.sin(t*23)*1.2:0,1);
  const fu=P(t,62.12,.3);s.fu.style.opacity=fu*.9;if(fu>0)pon(s.fu,ft('fuego',71,((t-62.12)*30)%71));s.fu.style.transform=`scale(${1.1+fu*.05})`;s.rj.style.opacity=fu*(.55+.45*Math.sin((t-62.12)*Math.PI*2*2.2))}});

/* 10. Callback: el polvo apaga todo. Extinfuego ya tiene página web */
E.push({a:63.45,b:68.75,build(s){s.style.background='#f1f3f6';s.po=el(s,'<img class="full">');
 s.lap=el(s,'<div class="c lap"><div class="pan"><img></div><div class="base"></div></div>');s.li=$('.pan img',s.lap);
 s.tel=el(s,telHTML);s.s0=$('.s0',s.tel);s.de=$('.dedo',s.tel);s.bl=el(s,'<div style="inset:0;background:#f4f5f7"></div>')},
 draw(s,t){pon(s.po,ft('polvo',117,mix(52,116,P(t,63.45,.45))));s.po.style.opacity=1-P(t,63.85,.3);s.bl.style.opacity=t<63.9?0:1-P(t,63.9,.35);
  pon(s.li,cap('escritorio',(t-63.75)*30));const L=out(P(t,63.8,.5)),Z=io(P(t,65.85,.6));C(s.lap,mix(540,-760,Z),mix(700,560,L),mix(1.2,.98,L),0,L);
  const q=out(P(t,64.05,.5));C(s.tel,mix(mix(1300,800,q),540,Z),mix(1080,700,Z),mix(.56,1,Z),mix(8,4,q)*(1-Z),q);
  pon(s.s0,cap('contacto',(t-65.55)*30));dedo(s.de,'contacto',(t-65.55)*30)}});

/* 11. Cierre */
E.push({a:68.55,b:71.1,en:'up',build(s){s.style.background='#ee252c';
 el(s,'<div style="left:-200px;top:1640px;width:1500px;height:70px;background:repeating-linear-gradient(90deg,#e8ebf0 0 90px,#b9c0cc 90px 180px);transform:rotate(-4deg);opacity:.9"></div>');
 s.lg=el(s,'<img class="c" src="a/img/logo-dark.svg" style="width:860px">');
 s.c1=el(s,'<div class="c" style="font:800 64px Archivo;font-stretch:88%">Cotizá por WhatsApp</div>');
 s.c2=el(s,'<div class="c ti" style="font-size:215px;display:flex;align-items:center;gap:26px"><svg style="width:124px;height:124px"><use href="#wa"/></svg>6775 2337</div>');
 s.c3=el(s,'<div class="c" style="font:700 58px Archivo;display:flex;align-items:center;gap:18px"><svg style="width:58px;height:58px"><use href="#tt"/></svg>@extinfuegobolivia</div>');
 s.c4=el(s,'<div class="c" style="background:#14213d;border-radius:999px;padding:20px 46px 24px;font:800 54px Archivo;font-stretch:88%">Link en el perfil</div>');
 s.c5=el(s,'<div class="c" style="font:600 34px Archivo;opacity:.85">Página web: Pixel Studio Bolivia</div>')},
 draw(s,t){C(s.lg,540,390,golpe(t,68.62,.3),0,ve(t,68.62,.06));C(s.c1,540,700,1,0,ve(t,68.85,.15));C(s.c2,540,880,golpe(t,68.9,.28),0,ve(t,68.9,.06));
  C(s.c3,540,1110,1,0,ve(t,69.2,.15));C(s.c4,540,1260,mix(.6,1,back(P(t,69.4,.3))),0,ve(t,69.4,.06));C(s.c5,540,1540,1,0,ve(t,69.7,.2))}});

/* Subtítulos: cada grupo toma sus palabras, en orden, de palabras.json (texto~n cuenta como n palabras) */
const SUB=`Estaba haciendo|la página web de *Extinfuego*...
y de repente,|empezó a oler *a quemado*.
¡Se me estaba|*quemando la casa!*
Menos mal...
que mi cliente|*vende extintores.*
*Extinfuego.*
Más de *20~1 años*|protegiendo empresas
en *Santa Cruz,*|*La Paz y Cochabamba.*
Hicieron la red contra incendios|de un túnel
de *1.200~2 metros*...
¿y *página web?*
*No tenían.*
Así que primero|*estudié la marca.*
El *rojo*|de sus extintores.
El *azul*|de sus uniformes.
Y fijate en el logo:
es *una mano*,
adentro *del fuego*,
diciendo: *alto.*
Después junté *todos los videos*|que grabamos juntos...
y los convertí|*en su página.*
Entrás,|y te recibe *el fuego.*
Tranqui:|*lo apagás vos*,
barriendo|*de lado a lado*,
como enseñan ellos.
Elegís qué querés proteger,
y te dice|*qué extintor va.*
Ves sus productos,|con *fotos reales.*
Movés la aguja|*del manómetro*,
y sabés si tu extintor|*todavía sirve.*
Te explica|*el certificado de bomberos*,
*paso a paso.*
Y armás|*tu cotización*,
que les llega directo|*por WhatsApp.*
Ah, y hay un botón|que dice: *no tocar.*
Obvio, *lo toqué.*
*Extinfuego*|ya tiene página web.
¿Y tu empresa...
tiene sus extintores|*al día?*`.split('\n');
const SIN=[[5.4,7.5],[10.6,16.4],[18.25,20.05],[22.1,23.98],[24.2,27.7],[31,32.6]];
window.TOTAL=71.1;let caps=[];
const listo=(async()=>{const W=await(await fetch('palabras.json')).json();let i=0;const n=x=>x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
 for(const g of SUB){const w=g.replace(/\*/g,'').split(/[ |]+/).filter(Boolean),k=i;w.forEach(x=>{const m=x.match(/~(\d+)/);if(m){i+=+m[1];return}if(n(x)!==n(W[i][0]))console.error('no calza',x,W[i][0]);i++});
  caps.push({a:W[k][1],b:W[i-1][2],h:g.replace(/~\d+/g,'').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\|/g,'<br>')})}
 if(i!==W.length)console.error('sobran',W.length-i);caps.forEach((c,j)=>{const s=caps[j+1]?.a??c.b+.6;c.b=Math.min(s,c.b+.45)});
 for(const n of ['hero','tabs','productos','manometro','sippci','cotiza','notocar','contacto','escritorio'])T[n]=await(await fetch(`a/seq/${n}.json`)).json();
 E.forEach((e,j)=>{e.s=el(st,`<div class="sc" style="z-index:${j+1}"></div>`);e.build(e.s);const n=E[j+1];if(n&&n.en)e.b=Math.max(e.b,n.a+.36)});   /* la escena de abajo sigue hasta que la nueva termina de entrar */
 await document.fonts.ready;await Promise.all(['900 40px Archivo','800 40px Archivo','600 40px Archivo','400 40px JB'].map(f=>document.fonts.load(f)));
 const u=new Set();$$('img[src]').forEach(e=>u.add(e.getAttribute('src')));$$('.foto div').forEach(e=>u.add(e.style.backgroundImage.slice(5,-2)));for(let i=0;i<4;i++)u.add(`a/img/g${i}.png`);
 await Promise.all([...u].map(x=>{const m=new Image();m.src=x;(window.kk??=[]).push(m);return m.decode().catch(()=>console.error('no carga',x))}));window.ready=true})();
/* Entradas entre escenas */
const entra={fade:(s,k)=>s.style.opacity=k,diag:(s,k)=>s.style.clipPath=k<1?`polygon(${mix(130,-40,k)}% 0,130% 0,130% 100%,${mix(170,0,k)}% 100%)`:'',
 up:(s,k)=>s.style.clipPath=k<1?`inset(${(1-k)*100}% 0 0 0)`:'',circ:(s,k)=>s.style.clipPath=k<1?`circle(${k*1250}px at 560px 1075px)`:''};
window.render=async t=>{pend.length=0;E.forEach(e=>{const v=t>=e.a&&t<e.b;e.s.style.visibility=v?'visible':'hidden';if(v){if(e.en)entra[e.en](e.s,io(P(t,e.a,.34)));e.draw(e.s,t)}});
 const c=SIN.some(([a,b])=>t>=a&&t<b)?null:caps.find(c=>t>=c.a-.04&&t<c.b-.04);const q=$('#cap'),h=c?`<span>${c.h}</span>`:'';if(q.dataset.h!==h){q.dataset.h=h;q.innerHTML=h}
 const f=Math.floor(t*12);$('#gr').style.backgroundImage=`url(a/img/g${f%4}.png)`;$('#gr').style.transform=`scale(${f%2?1:-1},${f%3?1:-1})`;await Promise.all(pend)};
