/* Día 42, La Mafia. Todo es función de t (segundos): render(t) dibuja el cuadro exacto. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],st=$('#st');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,d)=>cl((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const out=x=>1-(1-x)**4,inn=x=>x**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back=x=>1+2.2*(x-1)**3+1.2*(x-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const el=(p,h)=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstChild;p.append(e);return e};
const C=(e,x,y,s=1,r=0,o=1,ex='')=>{e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) ${ex} rotate(${r}deg) scale(${s})`;e.style.opacity=o};
const LOGO='<use href="#M"/><use href="#A1"/><use href="#F"/><use href="#I"/><use href="#A2"/>';
const logo=(w,f='#fff',la=f)=>`<svg class="c" viewBox="0 0 586 220" width="${w}" height="${w*.3754}"><g class="ma" fill="${f}">${LOGO}</g><use class="la" href="#La" fill="${la}"/></svg>`;
const golpe=(t,a,d=.32)=>mix(1.7,1,out(P(t,a,d))), ve=(t,a,d=.12)=>P(t,a,d);
const seq=(n,N,i)=>`a/seq/${n}/${String(cl(Math.round(i),0,N-1)).padStart(3,'0')}.jpg`;
const pend=[];const pon=(im,src)=>{if(im.dataset.s!==src){im.dataset.s=src;im.src=src;pend.push(im.decode().catch(()=>{}))}};
const prende=(t,a)=>{const k=(t-a)/.9;return k<0?0:k<.1?.8:k<.2?.1:k<.38?.2:k<.45?.9:k<.55?.35:1};
const E=[];

/* 1. Cine negro: persianas de luz sobre la foto del local */
const persiana=(p,op=1)=>el(p,`<div class="ab" style="left:-400px;top:-400px;width:1900px;height:2800px;background:repeating-linear-gradient(180deg,#000 0 62px,#0000 74px 128px,#000 140px);opacity:${op}"></div>`);
const noir=(s)=>{s.f=el(s,'<div class="pic" style="inset:-60px;background-image:url(a/img/portada.jpg);background-position:62% 100%"></div>');el(s,'<div style="inset:0;background:radial-gradient(90% 60% at 50% 62%,#0000 20%,#000d 100%)"></div>');s.p=persiana(s,.86);el(s,'<div style="inset:0;background:linear-gradient(#000c,#0000 55%)"></div>')};
E.push({a:0,b:3.95,build(s){noir(s);
 s.d=el(s,'<div class="c jo" style="font-size:150px">Día</div>');s.n=el(s,'<div class="c jo" style="font-size:640px;letter-spacing:-.05em">42</div>');
 s.t=el(s,'<div class="c jo" style="font-size:62px;font-weight:600">hasta que</div>');s.g=el(s,'<div class="c jo" style="font-size:170px;text-align:center;line-height:.98">Papingo<br>Maminga</div>');s.r=el(s,'<div class="c jo" style="font-size:96px">me responda</div>')},
 draw(s,t){s.f.style.transform=`scale(${1.04+t*.018})`;s.p.style.transform=`rotate(-11deg) translateY(${t*46-60}px)`;
 const k=io(P(t,1.12,.45));C(s.d,mix(540,225,k),mix(330,300,k),mix(1,.72,k));C(s.n,mix(540,450,k),mix(690,320,k),mix(1,.33,k));
 C(s.t,540,560,1,0,ve(t,1.25));C(s.g,540,770,golpe(t,1.6),0,ve(t,1.6));C(s.r,540,1020,golpe(t,2.6),0,ve(t,2.6))}});

/* 2. Primera plana: el diario gira y cae */
const diario=(h2,foto)=>`<div class="diario c"><div class="cab">El Día 42</div><div class="reg"><span>Santa Cruz, Bolivia</span><span>Edición especial</span><span>Barberías</span></div><h2>${h2}</h2>${foto}<div class="col">${'La crónica de hoy llega desde un local lleno de tubos de luz, sillones negros y espejos altos. Adentro, tijera, máquina y navaja. Afuera, un letrero de dos sílabas que en la ciudad se reconoce de lejos. '.repeat(3)}</div></div>`;
E.push({a:3.75,b:12.75,build(s){s.style.background='#c9c9c7';s.r=el(s,`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><g>${[...Array(24)].map((_,i)=>`<path d="M540 740L${540+1900*Math.cos(i*Math.PI/12)} ${740+1900*Math.sin(i*Math.PI/12)}L${540+1900*Math.cos((i+.5)*Math.PI/12)} ${740+1900*Math.sin((i+.5)*Math.PI/12)}Z" fill="#fff"/>`).join('')}</g></svg>`);
 s.a1=el(s,diario('Una de las más conocidas de Santa Cruz','<div class="pic" style="height:560px;background-image:url(a/img/trama.png);background-position:50% 30%"></div>'));
 s.a2=el(s,diario('Mini Tony y Kamikaze pasaron por sus sillones',`<div style="height:480px;background:repeating-linear-gradient(90deg,#0b0b0b 0 26px,#e9e9e7 26px 52px);display:grid;place-items:center"><div style="width:430px;height:430px;border-radius:50%;background:#e9e9e7;display:grid;place-items:center"><svg viewBox="0 0 400 600" height="370"><use href="#silla" fill="#0b0b0b"/></svg></div></div>`));
 s.me=['minitony','kamikaze'].map(n=>el(s,`<div class="c" style="width:1000px;height:850px;background:#fff;padding:22px;box-shadow:0 34px 90px #000b"><div class="pic" style="width:956px;height:806px;background-image:url(a/img/meme-${n}.jpg)"></div></div>`));
 s.n=el(s,'<div style="inset:0;background:#000"></div>');s.h=el(s,'<div style="left:-60px;top:0;width:1200px;height:1500px;background:radial-gradient(closest-side,#fff 0,#d8d8d8 34%,#0000 100%)"></div>');s.l=el(s,logo(900,'#000'))},
 draw(s,t){s.r.style.transformOrigin='540px 740px';s.r.style.transform=`rotate(${t*7}deg)`;
 const k=out(P(t,3.75,.85));C(s.a1,540,720,mix(.05,1,k)*(1+P(t,4.6,2.8)*.03),mix(-800,-3,k));
 const j=out(P(t,7.3,.8));C(s.a2,540,735,mix(.05,1,j)*(1+P(t,8.1,2.4)*.03),mix(760,4,j),t>=7.3?1:0);
 /* memes: Mini Tony cae grande; al nombrar a Kamikaze sube y deja lugar */
 const q=out(P(t,9.24,.26)),pu=a=>1+.05*Math.exp(-(t-a)*9)*Math.cos((t-a)*38),sh=a=>t>a&&t<a+.2?Math.sin(t*150)*8:0;
 C(s.me[0],mix(540,500,q)+sh(8.72),mix(760,475,q),mix(1.7,1,out(P(t,8.56,.16)))*mix(1,.69,q)*pu(8.72),mix(-4,-5,q),t>=8.56?1:0);
 C(s.me[1],580+sh(9.4),1010,mix(1.5,.69,out(P(t,9.24,.16)))*pu(9.4),4,t>=9.24?1:0);
 s.n.style.opacity=ve(t,10.36,.14);const p=prende(t,11.42);s.h.style.opacity=p;C(s.l,540,745,1,0,t>11.42?1:0)}});

/* 3. Arte óptico, perspectiva de tubos y plano del logo */
E.push({a:12.45,b:22.45,build(s){s.style.background='#000';
 s.o=el(s,`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0">${[...Array(17)].map((_,i)=>`<circle r="${1300-i*77}" fill="${i%2?'#000':'#fff'}"/>`).join('')}</svg>`);s.cs=$$('circle',s.o);
 s.q=el(s,'<div class="c jo" style="font-size:118px;background:#000;padding:44px 54px 26px;text-align:center">Estudié<br>la marca</div>');
 s.w=el(s,'<div style="inset:0"><div class="ab" style="left:0;top:0;width:1080px;height:960px;background:#fff;color:#000"></div><div class="ab" style="left:0;top:960px;width:1080px;height:960px;background:#000"></div></div>');[s.w1,s.w2]=s.w.children;
 s.t1=el(s,'<div class="c jo" style="font-size:300px;color:#000">Blanco</div>');s.t2=el(s,'<div class="c jo" style="font-size:300px">Negro</div>');
 s.te=el(s,'<div style="inset:0;background:#000"><svg viewBox="0 0 1080 1920" width="1080" height="1920"></svg></div>');const g=$('svg',s.te);s.tb=[];
 for(let z=0;z<7;z++)for(let l=0;l<4;l++)s.tb.push({z,l,e:g.appendChild(document.createElementNS('http://www.w3.org/2000/svg','path')),h:g.insertBefore(document.createElementNS('http://www.w3.org/2000/svg','path'),g.firstChild)});
 s.tl=el(s,'<svg viewBox="0 0 586 220" class="c" width="330"><g fill="#fff">'+LOGO+'<use href="#La"/></g></svg>');
 s.b=el(s,'<div style="inset:0;background:#f2f2f0"></div>');
 s.pl=el(s,`<svg class="ab" viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><g stroke="#000" stroke-width="1" opacity=".16">${[...Array(28)].map((_,i)=>`<path d="M0 ${i*70}H1080"/>`).join('')+[...Array(16)].map((_,i)=>`<path d="M${i*72} 0V1920"/>`).join('')}</g>
 <g class="cam"><g transform="translate(-293 -110)"><g class="gu" stroke="#000" stroke-width="1" fill="none">${[0,220,41,119,156].map(y=>`<path d="M-120 ${y}H706" pathLength="1"/>`).join('')+[0,122,213,300,433,521,586].map(x=>`<path d="M${x} -90V310" pathLength="1"/>`).join('')}<circle cx="366" cy="80" r="62" pathLength="1"/><circle cx="293" cy="110" r="330" pathLength="1"/></g>
 <g class="tr" stroke="#000" stroke-width="2.4" fill="#000">${LOGO}</g><use class="la2" href="#La" fill="#000"/></g></g></svg>`)},
 draw(s,t){s.cs.forEach((c,i)=>{const w=i*.42-t*5;c.setAttribute('cx',540+Math.cos(w*.6)*(i*13));c.setAttribute('cy',760+Math.sin(w*.6)*(i*13))});
 C(s.q,540,760,golpe(t,13.1,.3),0,ve(t,13.1)*(t<14.72?1:0));
 const a=out(P(t,14.72,.3)),b=out(P(t,15.05,.3));s.w.style.opacity=t<15.98?1:0;s.w1.style.transform=`translateX(${mix(-1080,0,a)}px)`;s.w2.style.transform=`translateX(${mix(1080,0,b)}px)`;
 C(s.t1,mix(-600,540,a),700,1,0,t<15.98?1:0);C(s.t2,mix(1700,540,b),1200,1,0,t<15.98?1:0);
 const T=t>=15.98&&t<18.4;s.te.style.opacity=T?1:0;s.tl.style.opacity=0;if(T){const zz=(t-15.98)*.75;s.tb.forEach(({z,l,e,h},i)=>{const f=(z)=>{const d=.5+z,x=430/d,y=[-560/d,-250/d];return{x,y}};const zn=z-(zz%1)+.12+(l>1?.0:0),A=f(Math.max(-.2,zn)),B=f(Math.max(-.2,zn)+.62);const cx=540,cy=1010;
  const D=[`M${cx-A.x*1.5} ${cy+A.y[0]}H${cx+A.x*1.5}`,`M${cx-A.x*1.5} ${cy+A.y[0]}L${cx-B.x*1.5} ${cy+B.y[0]}`,`M${cx+A.x*1.5} ${cy+A.y[0]}L${cx+B.x*1.5} ${cy+B.y[0]}`,`M${cx-B.x*1.5} ${cy+B.y[0]}H${cx+B.x*1.5}`][l];
  const on=prende(t,16.1+(6-z)*.13+l*.05),wd=cl(20/(.5+Math.max(0,zn)),2,34);for(const[p,w,o]of[[e,wd,1],[h,wd*3.6,.17]]){p.setAttribute('d',D);p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',w);p.setAttribute('stroke-linecap','butt');p.setAttribute('fill','none');p.setAttribute('opacity',o*on)}});
  C(s.tl,540,1010,.75+zz*.14,0,P(t,16.7,.4))}
 const p=t>=18.12?1:0;s.b.style.opacity=s.pl.style.opacity=p;const wipe=mix(100,0,out(P(t,18.12,.4)));s.b.style.clipPath=s.pl.style.clipPath=`inset(${wipe}% 0 0 0)`;
 if(p){const z=io(P(t,19.6,1.3)),sc=mix(1.62,4.7,z);$('.cam',s.pl).setAttribute('transform',`translate(540 760) scale(${sc}) translate(${-73*z} ${30*z})`);
  $$('.gu>*',s.pl).forEach((g,i)=>{g.style.strokeDasharray=1;g.style.strokeDashoffset=1-io(P(t,18.25+i*.04,.6));g.style.opacity=.55});
  const f=1-P(t,20.6,.3),tr=$('.tr',s.pl);tr.style.fillOpacity=f*P(t,18.6,.25);tr.style.strokeDasharray=900;tr.style.strokeDashoffset=900*(1-io(P(t,18.3,.7)));tr.style.opacity=mix(1,.32,P(t,20.6,.3));
  const L=$('.la2',s.pl);L.style.opacity=P(t,18.75,.25);const g=t>21.5?1+.16*Math.sin(P(t,21.5,.35)*Math.PI):1;L.setAttribute('transform',`translate(367 80) scale(${g}) translate(-367 -80)`)}}});

/* 4. Baraja art déco: los rangos */
const herr={Capo:'<path d="M-92-30H92V-8H-92z"/>'+[...Array(13)].map((_,i)=>`<path d="M${-92+i*14.5}-10h7v52h-7z"/>`).join(''),
 'Gánster':'<path d="M-34-46h68l8 26v88q0 20-20 20h-44q-20 0-20-20v-88z"/><path d="M-40-60h80v10h-80z"/>'+[...Array(8)].map((_,i)=>`<path d="M${-38+i*10.3}-76h5v14h-5z"/>`).join('')+'<path d="M-7 0h14v36h-14z" fill="var(--f)"/>',
 Underboss:'<g transform="rotate(-24)"><path d="M-104-22H20q14 0 14 14v24H-90q-14 0-14-14z"/><circle cx="38" cy="8" r="9"/><path d="M38 0L112 58q8 12-4 18L30 18z"/></g>',
 Boss:'<g transform="rotate(0)"><path d="M-9-84L10 22-6 26-26-70q4-16 17-14zM9-84L-10 22 6 26 26-70q-4-16-17-14z"/><path d="M-8 22a26 30 0 1 0 6 8zM-30 32a15 18 0 1 1-1 0zM8 22a26 30 0 1 1-6 8zM30 32a15 18 0 1 0 1 0z" fill-rule="evenodd"/></g>'};
const carta=(n,l,neg)=>{const k=neg?'#fff':'#000',f=neg?'#000':'#f4f4f2',ray=[...Array(15)].map((_,i)=>`<path d="M235 360L${235+230*Math.cos(Math.PI+(i+.5)*Math.PI/15)} ${360+300*Math.sin(Math.PI+(i+.5)*Math.PI/15)}" />`).join('');
 const med=`<g stroke="${k}" stroke-width="3" opacity=".9">${ray}</g><path d="M115 360a120 120 0 0 1 240 0z" fill="${f}" stroke="${k}" stroke-width="5"/><g transform="translate(235 312) scale(.78)" fill="${k}" style="--f:${f}">${herr[n]}</g><g fill="${k}" font-family="Josefin Sans" font-weight="700"><text x="62" y="102" font-size="78" text-anchor="middle">${l}</text></g>`;
 return `<div class="carta c ${neg?'neg':''}"><svg viewBox="0 0 470 720" width="470" height="720"><clipPath id="k${l}"><path d="M0 0h470v360H0z"/></clipPath><path d="M24 24h422v672H24zM36 36h398v648H36z" fill="none" stroke="${k}" stroke-width="3"/><g clip-path="url(#k${l})">${med}</g><g transform="rotate(180 235 360)" clip-path="url(#k${l})">${med}</g><path d="M36 318h398v84H36z" fill="${k}"/><text x="235" y="382" font-size="${n.length>8?58:66}" fill="${f}" text-anchor="middle" font-family="Josefin Sans" font-weight="700">${n}</text></svg></div>`};
E.push({a:22.1,b:29.6,build(s){s.style.background='#000';
 s.r=el(s,`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><g stroke="#fff" stroke-width="2" opacity=".28">${[...Array(48)].map((_,i)=>`<path d="M540 760L${540+1700*Math.cos(i*Math.PI/24)} ${760+1700*Math.sin(i*Math.PI/24)}"/>`).join('')}</g></svg>`);
 s.do=[...Array(4)].map(()=>el(s,`<div class="carta c dorso"><svg viewBox="0 0 470 720" width="470" height="720" style="margin:-14px"><defs></defs>${[...Array(26)].map((_,i)=>`<path d="M-200 ${i*52-300}L670 ${i*52-800+520}" stroke="#f4f4f2" stroke-width="17"/>`).join('')}<path d="M115 290h240v140H115z" fill="#000" stroke="#f4f4f2" stroke-width="5"/><g transform="translate(145 326) scale(.307)" fill="#f4f4f2">${LOGO}<use href="#La"/></g></svg></div>`));
 s.q=el(s,'<div class="c jo" style="font-size:112px">Tienen rangos</div>');
 s.ca=[['Capo','C'],['Gánster','G'],['Underboss','U'],['Boss','B',1]].map(a=>el(s,carta(...a)))},
 draw(s,t){s.r.style.transformOrigin='540px 760px';s.r.style.transform=`rotate(${t*3}deg)`;const A=[25.88,26.6,27.4,28.72];
 C(s.q,540,270,1,0,P(t,24.68,.15)*(1-P(t,28.6,.12)));
 const px=[250,540,830],fan=i=>[540+(i-1.5)*150,800+Math.abs(i-1.5)*26,(i-1.5)*11];
 s.ca.forEach((c,i)=>{const d=s.do[i],k=out(P(t,22.25+i*.13,.5)),[fx,fy,fr]=fan(i),f=P(t,A[i]-.1,.36),m=io(P(t,A[i]-.1,.42)),boss=i===3;
  let X=boss?540:px[i],Y=boss?760:i===1?700:770,R=boss?0:(i-1)*7,S=boss?1.36:.8;const open=io(P(t,25.35,.4));
  const bx=mix(fx,boss?540:px[i],open),by=mix(fy,boss?1730:770,open),br=mix(fr,R,open),bs=mix(.86,boss?.5:.8,open);
  const x=mix(540,bx,k),y=mix(2300,by,k),flip=f<.5?1-f*2:f*2-1;
  C(d,mix(x,X,m),mix(y,Y,m),mix(bs,S,m),mix(br*k,R,m),f<.5?1:0,`scaleX(${flip})`);C(c,mix(x,X,m),mix(y,Y,m),mix(bs,S,m)*(boss?mix(1.12,1,out(P(t,A[i]+.1,.3))):1),mix(br,R,m),f>=.5?1:0,`scaleX(${flip})`);
  c.style.zIndex=d.style.zIndex=boss?9:i;if(!boss&&t>28.62){const q=out(P(t,28.62,.35));C(c,X+(i-1)*150*q,Y+(i===1?-150:0)*q,mix(.8,.7,q),R+(i-1)*9*q,mix(1,.45,q))}})}});

/* 5. El expediente */
E.push({a:29.3,b:41.45,build(s){s.style.background='radial-gradient(90% 60% at 50% 38%,#6a6a6a,#161616 85%)';
 s.car=el(s,'<div class="ab" style="left:70px;top:170px;width:940px;height:1150px;background:#8d8d8b;border-radius:14px;box-shadow:0 40px 90px #000c"><div class="ab" style="left:40px;top:-54px;width:360px;height:70px;background:#8d8d8b;border-radius:16px 16px 0 0"></div></div>');
 s.h=el(s,`<div class="ab te" style="left:108px;top:205px;width:864px;height:1080px;background:#efefec;color:#111;padding:60px 60px;font-size:50px;box-shadow:0 8px 30px #0006"><div class="l" style="font-size:78px;line-height:1">Caso n.º 42</div><div class="l" style="font-size:44px;margin:6px 0 38px;border-bottom:4px solid #111;padding-bottom:18px">Asunto: La Mafia, barbería</div><div class="l">Sucursales: 2</div><div class="l" style="font-size:36px;margin-bottom:22px">Los Cusis y Santos Dumont</div><div class="l">Reseñas: 3.130</div><div class="l" style="margin-top:22px">Promedio: 4,9 de 5</div><div class="l" style="margin-top:22px">Página propia:</div></div>`);
 s.ls=$$('.l',s.h).map(e=>{const T=e.textContent;e.innerHTML=[...T].map(c=>`<span>${c}</span>`).join('');return $$('span',e)});
 const f=(i,x)=>`<div class="c" style="width:330px;height:300px;background:#fff;padding:16px;box-shadow:0 14px 34px #0009"><div class="pic" style="width:298px;height:268px;background-image:url(a/img/${i}.jpg);background-position:${x}"></div></div>`;
 s.f1=el(s,f('cusis','50% 18%'));s.f2=el(s,f('ventana','50% 20%'));
 s.se=el(s,'<div class="c te" style="font-size:96px;border:12px solid #111;padding:26px 34px 8px;color:#111;text-align:center;line-height:1;background:#efefec55">No encontrada</div>');
 s.mu=el(s,'<div style="inset:0;background:#d6d6d3"></div>');
 s.hi=el(s,'<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0;z-index:3"><path d="M330 470C460 640 520 560 600 760S760 900 750 960" fill="none" stroke="#000" stroke-width="8" pathLength="1"/></svg>');
 s.k1=el(s,'<div class="c" style="width:600px;background:#fff;color:#000;padding:40px 44px 34px;box-shadow:0 16px 40px #0005;text-align:center"><div style="font:800 46px Albert Sans">la.mafia.oficial.bo</div><div style="font:500 36px Albert Sans;margin-top:12px;color:#444">Link en la biografía</div></div>');
 s.k2=el(s,'<div class="c" style="width:560px;background:#000;color:#fff;padding:56px 44px 44px;box-shadow:0 16px 40px #0005;text-align:center"><div class="jo" style="font-size:84px">Otra app</div><div style="font:500 38px Albert Sans;margin-top:8px;color:#ccc">fresha.com</div></div>');
 s.pi=[0,1].map(()=>el(s,'<div class="c" style="width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#777 40%,#111);z-index:4;box-shadow:6px 12px 10px #0006"></div>'))},
 draw(s,t){const k=out(P(t,29.3,.55));s.car.style.transform=`translateY(${mix(1700,0,k)}px) rotate(${mix(9,-1.6,k)}deg)`;const j=out(P(t,29.8,.5));s.h.style.transform=`translateY(${mix(1700,0,j)}px) rotate(${mix(-10,.8,j)}deg)`;
 [30.1,30.55,31.2,31.6,32.4,34.2,36.05].forEach((a,i)=>s.ls[i].forEach((c,n)=>c.style.opacity=t>=a+n*.036?1:0));
 const d=(e,a,x,y,r)=>{const q=out(P(t,a,.4));C(e,mix(1500,x,q),mix(y-300,y,q),.76,mix(r+40,r,q),t>=a?1:0)};d(s.f1,31.35,868,640,6);d(s.f2,31.75,862,890,-5);
 C(s.se,520,1130,mix(2.6,1,out(P(t,37.24,.18))),-7,ve(t,37.24,.06));
 const sh=t>37.4&&t<37.6?Math.sin(t*160)*9:0;s.style.translate=`${sh}px 0`;
 const m=t>=38.45;const w=out(P(t,38.45,.4));for(const e of[s.mu]){e.style.clipPath=`inset(0 0 0 ${mix(100,0,w)}%)`}
 s.hi.style.opacity=m?1:0;const p=$('path',s.hi);p.style.strokeDasharray=1;p.style.strokeDashoffset=1-io(P(t,39.55,.6));
 const a=out(P(t,38.65,.4)),b=out(P(t,40,.35));C(s.k1,mix(-500,450,a),390,1.25,-4,m?1:0);C(s.k2,mix(1700,640,b),1080,1.25,5,m?1:0);C(s.pi[0],330,470,1,0,P(t,39.2,.08)*(m?1:0));C(s.pi[1],750,960,1,0,P(t,40.25,.08)*(m?1:0))}});

/* 6. Luz: la página se enciende y el tubo la recorre */
const tel=(p)=>{const e=el(p,'<div class="tel c"><div class="p"><img></div></div>');e.im=$('img',e);return e};
E.push({a:41.15,b:48.95,build(s){s.style.background='#000';s.l=el(s,'<div style="left:-200px;top:-300px;width:1480px;height:1900px;background:radial-gradient(closest-side,#8a8a8a,#0000)"></div>');
 s.tu=el(s,'<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><g class="te1" stroke="#fff"><path d="M150 130H930" stroke-width="16"/><path d="M150 130H930" stroke-width="60" opacity=".16"/><path d="M260 0V122M820 0V122" stroke-width="3" opacity=".6"/></g><g class="li" stroke="#fff" fill="none"><path d="M70 -20V420H190M890 640H1010V1310H70V1960" stroke-width="13" pathLength="1"/><path d="M70 -20V420H190M890 640H1010V1310H70V1960" stroke-width="46" opacity=".16" pathLength="1"/></g></svg>');
 s.t=tel(s);s.h=el(s,'<div class="c jo" style="font-size:150px">Se la hice</div>')},
 draw(s,t){const on=prende(t,43.95);s.l.style.opacity=on*.75;$('.te1',s.tu).style.opacity=mix(.12,1,on);const L=io(P(t,45.85,2));$$('.li path',s.tu).forEach(p=>{p.style.strokeDasharray='1 1';p.style.strokeDashoffset=1-L;p.style.visibility=L>0?'visible':'hidden'});
 C(s.h,540,700,golpe(t,41.45),0,ve(t,41.45)*(1-P(t,42.4,.15)));
 const k=out(P(t,42.4,.7)),z=io(P(t,45.7,.8));C(s.t,540,mix(2300,mix(755,765,z),k),mix(.95,.9,z),0,1,`perspective(1800px) rotateY(${mix(-24,mix(-9,8,z),k)}deg) rotateX(${mix(20,3,k)}deg)`);
 pon(s.t.im,seq('entra',147,(t-43.95)*30));s.t.im.style.opacity=t<43.95?.12:1}});

/* 7. Póster suizo, hoja de contactos y botón */
E.push({a:48.65,b:55.45,build(s){s.style.background='#fff';
 s.b=el(s,'<div class="ab" style="left:0;top:0;width:1080px;height:1920px;background:#000"></div>');s.n=el(s,'<div class="c jo" style="font-size:270px;color:#fff;mix-blend-mode:difference;letter-spacing:-.05em;font-variant-numeric:tabular-nums"></div>');
 s.u=el(s,'<div class="ab jo" style="left:60px;top:430px;font-size:80px;line-height:1.05;color:#fff;mix-blend-mode:difference">Corte de<br>cabello<br><br><span style="font-size:62px"></span><br><br>Bs</div>');s.t=tel(s);
 const fo=['corte-2','corte-7','corte-5','corte-8','corte-1','corte-4','corte-3'],ti=(o)=>`<div class="ab" style="width:4200px;height:560px;background:#000;display:flex;gap:18px;padding:66px 18px;background-image:repeating-linear-gradient(90deg,#0000 0 22px,#fff 22px 50px,#0000 50px 72px);background-size:72px 26px;background-repeat:repeat-x;background-position:0 20px">${[...fo.slice(o),...fo,...fo].slice(0,11).map(f=>`<div class="pic" style="flex:none;width:340px;height:428px;background-image:url(a/img/${f}.jpg);background-position:50% 30%;box-shadow:0 0 0 1px #000"></div>`).join('')}<div class="ab" style="left:0;right:0;bottom:20px;height:26px;background:repeating-linear-gradient(90deg,#0000 0 22px,#fff 22px 50px,#0000 50px 72px)"></div></div>`;
 s.fi=el(s,'<div style="inset:0;background:#fff"></div>');s.x=el(s.fi,ti(0));s.y=el(s.fi,ti(3));
 s.ci=el(s.fi,'<svg class="ab" viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><path d="M352 700C330 480 700 440 745 690S600 1010 440 960 330 720 420 580" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" pathLength="1"/></svg>');
 s.e=el(s,'<div style="inset:0;background:#d6d6d4"></div>');s.t2=tel(s);
 s.bo=el(s,'<div class="c jo" style="font-size:110px;background:#000;color:#fff;padding:64px 90px 40px">Reservar</div>');s.ma=el(s,'<svg class="ab" viewBox="0 0 60 70" width="190" style="left:0;top:0"><path d="M22 4c4 0 7 3 7 7v18c10-2 26 3 26 14 0 12-5 24-14 24H27C18 67 8 46 5 41c-2-5 5-9 10-3V11c0-4 3-7 7-7z" fill="#fff" stroke="#000" stroke-width="3.5"/></svg>');s.o=el(s,'<div class="c" style="width:200px;height:200px;border-radius:50%;background:#000"></div>')},
 draw(s,t){const sw=50.45,k=io(P(t,sw,.38));s.b.style.transform=`translateX(${mix(-540,540,k)}px)`;
 const v=Math.round(mix(150,100,out(P(t,sw+.1,.7))));s.n.textContent=v;C(s.n,262,1085,1,0,P(t,49.35,.1));$('span',s.u).textContent=k<.5?'Los Cusis':'Santos Dumont';s.u.style.opacity=P(t,48.95,.15);
 const p=out(P(t,48.75,.6));C(s.t,782,mix(2300,750,p),.9,mix(12,2,p));pon(s.t.im,seq('precios',96,(t-sw+1.1)*30));
 const f=t>=51.62&&t<53.1;s.fi.style.opacity=f?1:0;const h=t-51.62;s.fi.style.clipPath=`inset(${mix(50,0,out(P(t,51.62,.3)))}% 0)`;s.x.style.transform=`translate(${-120-1050*out(P(t,51.62,1.1))}px,180px) rotate(-4deg)`;s.y.style.transform=`translate(${-1500+1000*out(P(t,51.62,1.1))}px,760px) rotate(-4deg)`;s.ci.firstChild.style.strokeDasharray=1;s.ci.firstChild.style.strokeDashoffset=1;
 const g=t>=52.9;s.e.style.opacity=g?1:0;s.e.style.clipPath=`inset(0 ${mix(100,0,out(P(t,52.9,.3)))}% 0 0)`;const q=out(P(t,52.95,.45));C(s.t2,540,mix(2300,740,q),.98,mix(-10,0,q),g?1:0);if(g)pon(s.t2.im,seq('equipo',48,(t-52.95)*30));
 const r=out(P(t,54.02,.28)),ap=t>54.45&&t<54.62?.93:1;C(s.bo,540,1010,mix(.4,1,r)*ap,0,ve(t,54.02,.06));const m=out(P(t,54.12,.34));s.ma.style.transform=`translate(${mix(1100,560,m)}px,${mix(1500,1020,m)}px) scale(${ap})`;s.ma.style.opacity=t>54.1?1:0;
 C(s.o,540,1010,mix(0,13,inn(P(t,54.72,.4))),0,t>54.72?1:0)}});

/* 8. Poste de barbero: franjas y palabras */
E.push({a:55.1,b:61,build(s){s.style.background='#000';s.q=el(s,'<div class="c jo" style="font-size:176px;text-align:center">¿En qué<br>les ayuda?</div>');
 s.fr=el(s,'<div style="inset:0"></div>');s.ba=[...Array(9)].map((_,i)=>el(s.fr,`<div class="ab" style="left:-700px;top:${i*290-560}px;width:2500px;height:146px;background:#fff"></div>`));s.fr.style.transform='rotate(-24deg)';
 s.w=[['qué quiere','#fff','#000'],['cuánto cuesta','#000','#fff'],['y con quién','#fff','#000']].map(([w,b,c],i)=>el(s,`<div class="ab" style="left:0;top:${170+i*385}px;width:1080px;height:385px;background:${b};color:${c}"><div class="c jo" style="font-size:${w.length>11?150:180}px">${w}</div></div>`))},
 draw(s,t){C(s.q,540,740,golpe(t,55.28),0,ve(t,55.28)*(t<56.5?1:0));s.fr.style.opacity=t>=56.5?1:0;const k=out(P(t,56.5,.4));s.ba.forEach((b,i)=>b.style.transform=`translate(${mix(i%2?2600:-2600,0,k)}px,${((t-56.5)*150)%290}px)`);
 [57.9,58.66,59.6].forEach((a,i)=>{const q=out(P(t,a,.3)),e=s.w[i];e.style.clipPath=`inset(0 ${i%2?0:mix(100,0,q)}% 0 ${i%2?mix(100,0,q):0}%)`;C(e.firstChild,mix(i%2?760:320,540,q),208)})}});

/* 9. Cine mudo */
const deco=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" class="ab" style="left:0;top:0"><g fill="none" stroke="#fff"><path d="M90 250h900v1000H90z" stroke-width="5"/><path d="M112 272h856v956H112z" stroke-width="2"/>${[[90,250,1,1],[990,250,-1,1],[90,1250,1,-1],[990,1250,-1,-1]].map(([x,y,a,b])=>`<g transform="translate(${x} ${y}) scale(${a} ${b})" stroke-width="4"><path d="M0 170H52V118H118V52H170V0" fill="#000"/><path d="M0 140H34V34H140V0M0 0L118 118"/></g>`).join('')}</g><g transform="translate(540 1130)" fill="#fff"><path d="M-170-3h110v6h-110zM60-3h110v6H60z"/><path d="M0-24l24 24-24 24-24-24z"/></g></svg>`;
E.push({a:60.7,b:65.75,build(s){s.style.background='#000';s.m=el(s,`<div style="inset:0">${deco}</div>`);s.x=el(s.m,'<div class="ab li" style="left:150px;top:510px;width:780px;height:560px;display:grid;place-items:center;text-align:center;font-size:92px"><p></p></div>');
 s.pw='Les hago una oferta que no van a poder rechazar'.split(' ');$('p',s.x).innerHTML=s.pw.map(w=>`<span>${w}</span>`).join(' ');s.ps=$$('span',s.x);s.l=el(s,logo(380));
 s.i=el(s,'<div style="inset:0;background:#000"><div class="pic ab" style="inset:0;background-image:url(a/img/portada.jpg);background-position:62% 60%"></div></div>');s.j=el(s,'<div class="c jo" style="font-size:134px;background:#fff;color:#000;padding:42px 46px 20px">¿La hacemos juntos?</div>');s.v=el(s,'<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><path stroke="#fff" stroke-width="2" opacity=".5"/></svg>')},
 draw(s,t){const f=Math.floor(t*14);s.m.style.opacity=.93+rnd(f)*.07;s.m.style.transform=`translate(${(rnd(f+3)-.5)*3}px,${(rnd(f+8)-.5)*5}px)`;const x=rnd(Math.floor(t*5))*1080;$('path',s.v).setAttribute('d',t<64.1&&rnd(f+5)>.45?`M${x} 0L${x+6} 1920`:'M0 0');
 C(s.l,540,415,1,0,P(t,60.75,.2)*(t<64.1?1:0));[61.6,61.8,61.95,62.08,62.48,62.72,62.88,63.02,63.12,63.36].forEach((a,i)=>s.ps[i]&&(s.ps[i].style.opacity=ve(t,a,.1)));
 const k=out(P(t,64.08,.45)),c=inn(P(t,65.2,.35));s.i.style.clipPath=`circle(${mix(mix(0,1250,k),0,c)}px at 520px 830px)`;s.i.firstChild.style.transform=`scale(${1.05+(t-64)*.04})`;C(s.j,540,1200,golpe(t,64.24,.28)*.72,0,ve(t,64.24)*(t<65.25?1:0))}});

/* 10. El sillón vacío: sigo esperando */
E.push({a:65.45,b:71.8,build(s){s.style.background='#000';
 s.co=el(s,'<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="left:0;top:0"><defs><linearGradient id="hz" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient><linearGradient id="si"><stop stop-color="#111"/><stop offset=".45" stop-color="#777"/><stop offset=".55" stop-color="#aaa"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient></defs><path d="M470 -20H610L930 1190H150z" fill="url(#hz)"/><ellipse cx="540" cy="1190" rx="400" ry="92" fill="#e9e9e9"/><ellipse cx="540" cy="1192" rx="180" ry="34" fill="#000" opacity=".55"/><g class="g"><use href="#silla" fill="url(#si)" stroke="#000" stroke-width="3"/></g></svg>');
 s.n=el(s,'<div class="c jo" style="font-size:104px;text-align:center;line-height:1.02">Papingo Maminga</div>');s.b=el(s,'<div class="c" style="background:#fff;border-radius:60px;padding:34px 44px;display:flex;gap:20px">'+'<i style="width:30px;height:30px;border-radius:50%;background:#000"></i>'.repeat(3)+'</div>');
 s.w=el(s,'<div class="c jo" style="font-size:110px">sigo esperando</div>');
 s.f=el(s,'<div style="inset:0"></div>');noir(s.f);[...s.f.children].forEach(e=>e.style.position='absolute');s.ff=s.f.f;s.fp=s.f.p;s.m=el(s,'<div class="c jo" style="font-size:80px;font-weight:600">Mañana</div>');s.d=el(s,'<div class="c jo" style="font-size:150px">Día</div>');s.k=el(s,'<div class="c jo" style="font-size:640px;letter-spacing:-.05em">43</div>')},
 draw(s,t){s.style.clipPath=`circle(${mix(0,1500,io(P(t,65.45,.5)))}px at 540px 830px)`;const c=Math.cos(.95*Math.sin((t-65.45)*1.1));$('.g',s.co).setAttribute('transform',`translate(540 1196) scale(${1.02*(Math.abs(c)<.16?.16*(c<0?-1:1):c)} 1.02) translate(-200 -590)`);
 const h=t<69.2?1:0;C(s.n,540,330,1,0,P(t,65.62,.15)*h);C(s.b,540,500,out(P(t,66.6,.25)),0,(t>66.6&&t<67.44?1:0));$$('i',s.b).forEach((d,i)=>d.style.opacity=.25+.75*(Math.sin(t*11-i*1.1)>.1));C(s.w,540,480,golpe(t,67.44),0,ve(t,67.44)*h);
 const p=1-h;s.f.style.opacity=p;s.ff.style.transform='scale(1.12)';s.fp.style.transform=`rotate(-11deg) translateY(${(t-69.2)*46-60}px)`;C(s.m,540,150+80,1,0,p);C(s.d,540,350,1,0,p);C(s.k,540,700,mix(1.25,1,out(P(t,69.2,.3))),0,p)}});

/* Subtítulos: cada grupo toma sus palabras, en orden, de palabras.json */
const SUB=`Día 42|hasta que *Papingo Maminga*|me responda.
Hoy, una de las barberías|*más conocidas* de Santa Cruz.
Por sus sillones pasaron|*Mini Tony y Kamikaze*.
Se llama...
*La Mafia.*
Primero, *estudié la marca*.
Todo en *blanco y negro*.
El techo, lleno|de *tubos de luz*.
Y fijate en *el logo*:
adentro de Mafia,|está escondido *el La*.
Y hay un detalle|que *me encantó*:
sus barberos|tienen *rangos*.
Capo,
Gánster,
Underboss...
y *Boss.*
Después, *abrí el caso*.
*Dos* sucursales.
Más de *tres mil* reseñas.
*Cuatro coma nueve* de cinco.
¿Y *página propia*?
No encontré *ninguna*.
El link de su Instagram|te manda a *otra aplicación*.
Así que *se la hice*.
Entrás, y *el logo se prende*|como el letrero de su pared.
Y *una línea de luz*|te lleva por toda la página.
Elegís tu sucursal, y *los precios|cambian solos*.
Mirás *los cortes*,
ves *quién te atiende*...
y *reservás*.
¿En qué *les ayuda*?
El cliente llega sabiendo
*qué quiere*,
*cuánto cuesta*,
y *con quién*.
La Mafia:
les hago *una oferta*
que no van a *poder rechazar*.
¿La hacemos *juntos*?
Y *Papingo Maminga*...
*sigo esperando.*`.split('\n');
window.TOTAL=71.8;let caps=[];
const listo=(async()=>{const W=await(await fetch('palabras.json')).json();let i=0;const n=x=>x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
 for(const g of SUB){const w=g.replace(/\*/g,'').split(/[ |]+/);const w0=n(w[0]),k=i;w.forEach(x=>{if(x==='42'){i+=3;return}if(n(x)!==n(W[i][0]))console.error('no calza',x,W[i][0]);i++});caps.push({a:W[k][1],b:W[i-1][2],h:g.replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\|/g,'<br>')})}
 if(i!==W.length)console.error('sobran',W.length-i);caps.forEach((c,j)=>{const s=caps[j+1]?.a??c.b+.6;c.b=Math.min(s,c.b+.45)});
 E.forEach((e,j)=>{e.s=el(st,`<div class="sc" style="z-index:${j+1}"></div>`);e.build(e.s)});
 await document.fonts.ready;await Promise.all(['700 40px "Josefin Sans"','600 40px "Josefin Sans"','800 40px "Albert Sans"','500 40px "Albert Sans"','40px "Special Elite"','40px "Abril Fatface"','700 40px "Old Standard TT"','40px "Old Standard TT"','700 40px UnifrakturCook','40px Limelight'].map(f=>document.fonts.load(f)));
 const u=new Set();$$('.pic').forEach(e=>u.add(e.style.backgroundImage.slice(5,-2)));for(let i=0;i<4;i++)u.add(`a/img/g${i}.png`);await Promise.all([...u].map(x=>{const m=new Image();m.src=x;(window.kk??=[]).push(m);return m.decode()}));window.ready=true})();
/* Entradas entre escenas */
const entra={1:(s,k)=>{const h=mix(0,100,k);s.style.maskImage=s.style.webkitMaskImage=k<1?`repeating-linear-gradient(169deg,#000 0 ${h*1.28}px,#0000 ${h*1.28}px 128px)`:''},
 2:(s,k)=>s.style.clipPath=k<1?`circle(${k*1300}px at 540px 745px)`:'',3:(s,k)=>s.style.clipPath=k<1?`polygon(${mix(130,-40,k)}% 0,130% 0,130% 100%,${mix(170,0,k)}% 100%)`:'',
 6:(s,k)=>s.style.clipPath=k<1?`inset(${50-k*50}% 0)`:'',8:(s,k)=>{s.style.maskImage=s.style.webkitMaskImage=k<1?`repeating-linear-gradient(90deg,#000 0 ${k*108}px,#0000 ${k*108}px 108px)`:''}};
window.render=async t=>{pend.length=0;E.forEach((e,j)=>{const v=t>=e.a&&t<e.b;e.s.style.visibility=v?'visible':'hidden';if(v){entra[j]?.(e.s,io(P(t,e.a,.34)));e.draw(e.s,t)}else e.s.querySelectorAll('.c').length});
 const c=caps.find(c=>t>=c.a-.04&&t<c.b-.04);const q=$('#cap'),h=c?`<span>${c.h}</span>`:'';if(q.dataset.h!==h){q.dataset.h=h;q.innerHTML=h}
 const f=Math.floor(t*12);$('#gr').style.backgroundImage=`url(a/img/g${f%4}.png)`;$('#gr').style.transform=`scale(${f%2?1:-1},${f%3?1:-1})`;await Promise.all(pend)};
