/* Todo es función de t (segundos). render(t) dibuja el cuadro exacto. */
const $=(s,r=document)=>r.querySelector(s), st=$('#st');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), P=(t,a,d)=>cl((t-a)/d), mix=(a,b,k)=>a+(b-a)*k;
const out=x=>1-(1-x)**4, io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2, back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}, jit=(n,a)=>(rnd(n)-.5)*2*a;
const q=(t,f=8)=>Math.floor(t*f+1e-6)/f;                       // stop motion: congela a f cuadros por segundo
const esc=[];let G,starts=[],TOTAL=0;
const el=(p,h)=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstChild;p.append(e);return e};
const pos=(e,x,y,r=0,s=1,o=1,x3='')=>{e.style.transform=`translate(${x}px,${y}px) ${x3} rotate(${r}deg) scale(${s})`;e.style.opacity=o};
const img=(p,n,w,c='')=>el(p,`<img class="${c}" src="a/${n}" style="left:${-w/2}px;top:0;width:${w}px">`);
const mid=(e)=>{const T=e.style.transform;e.style.transform='none';const r=e.getBoundingClientRect(),w=e.offsetWidth??r.width,h=e.offsetHeight??r.height;e.style.transform=T;e.style.left=-w/2+'px';e.style.top=-h/2+'px';return e};   // ancla al centro
const bg=(p,n)=>el(p,`<div style="inset:0;background:url(a/${n}) center/cover"></div>`);
const ph=(p,src,w,h,op='50% 50%')=>{const e=el(p,`<div class="ph" style="width:${w}px;height:${h}px"><img src="${src}" style="object-position:${op}"></div>`);return mid(e)};
// papelito que cae por pasos: a=inicio, llega con rebote y queda vibrando apenas
const drop=(e,t,a,x,y,r,n,s=1,from=[0,-900],f=10)=>{const T=q(t,f),k=P(T,a,.5),b=back(k),z=Math.floor(T*4);pos(e,x+from[0]*(1-b)+jit(n+z,3),y+from[1]*(1-b)+jit(n+z+50,3),r+(1-k)*jit(n,50)+jit(n+z+9,1.3),s*mix(1.25,1,k),T>=a?1:0)};
const cutw=(p,n,w)=>{const e=el(p,`<img class="cut" src="a/c-${n}.png" style="width:${w}px">`);return e};

/* 1. Collage de papel, stop motion */
esc.push({build(s){bg(s,'black.jpg');
 s.disc=mid(el(s,'<div style="width:880px;height:880px;border-radius:50%;background:url(a/gold.jpg);filter:url(#rough) drop-shadow(0 12px 14px #000a)"></div>'));
 s.pic=mid(cutw(s,'picanha',440));
 s.side=[['nachos',430],['corte',270],['burger',350],['p2',330]].map(([n,w])=>mid(cutw(s,n,w)));
 s.let=[...'DÍA40'].map((c,i)=>mid(el(s,`<div class="${i>2?"num":"bod"} cut" style="font-size:${i>2?250:190}px;padding:14px 26px 22px;color:${i%2?'#17130f':'#f5eedd'};background:url(a/${i%2?'white':['black','','gold','','black'][i]||'gold'}.jpg);background-color:#333;clip-path:polygon(${3+i}% 2%,97% ${i+1}%,99% 96%,${2+i}% 99%)">${c}</div>`)));
 s.str=mid(el(s,'<div class="bod" style="font-size:150px;padding:18px 50px 34px;background:url(a/white.jpg);color:#17130f;clip-path:polygon(0 6%,20% 0,60% 5%,100% 0,98% 50%,100% 96%,70% 100%,30% 95%,1% 100%)">BRAZZA</div>'));
 s.note=mid(el(s,'<div class="hand cut" style="font-size:84px;padding:34px 44px;background:#ffd84a;color:#1b1710;white-space:nowrap">Nadie me la<br>pidió</div>'));},
 draw(s,t,c){const T=q(t,8),z=Math.floor(T*4);
 pos(s.disc,540,860,z*7,mix(.86,1,out(P(T,c[1],.5))));
 pos(s.pic,540+jit(z,4),885+jit(z+9,4),jit(z+3,2.2)+(t>c[1]&&t<c[1]+.6?8*Math.sin(T*22):0),1);
 const L=[[170,262,-7],[318,250,4],[480,264,-3],[705,275,4],[905,285,-5]];
 s.let.forEach((e,i)=>{const [x,y,r]=L[i];if(i<3||1)drop(e,t+.55,i*.07,x+20,y+20,r,i*13,1,[0,-600])});
 drop(s.str,t,c[1]+.15,540,1085,-4,70,1,[1000,0]);
 [[205,760,-16],[880,690,14],[890,1090,9],[205,1130,-8]].forEach(([x,y,r],i)=>drop(s.side[i],t,c[1]+.5+i*.16,x,y,r,90+i*7,1,[x<540?-600:600,200]));
 drop(s.note,t,c[2]+.05,700,640,9,120,1.05,[0,-900]);}});

/* 2. Tinta y grabado: el logo se dibuja, después caen las fotos */
esc.push({build(s){bg(s,'paper.jpg');
 s.cow=el(s,'<img src="../img/vaca.jpg" style="left:540px;top:690px;width:640px;mix-blend-mode:multiply">');
 s.bar=el(s,'<img src="a/barril.jpg" style="left:-40px;top:735px;width:520px;mix-blend-mode:multiply">');
 s.logo=el(s,`<svg viewBox="0 0 470 500" style="left:290px;top:300px;width:500px"><defs><mask id="lm" maskUnits="userSpaceOnUse" x="0" y="0" width="470" height="500"><path id="lp" d="M250 262 C190 300 120 318 60 312 C0 300 5 250 20 200 C45 110 75 60 110 25 C150 0 210 20 290 75 C370 125 445 200 452 250 C445 310 380 375 300 430 C230 480 110 490 60 460 C30 435 22 400 16 365" fill="none" stroke="#fff" stroke-width="58" stroke-linecap="round"/><rect id="lb" x="92" y="100" width="256" height="298" fill="#fff"/></mask></defs><image href="../img/logo.png" width="470" height="500" mask="url(#lm)"/></svg>`);
 s.lp=$('#lp',s);s.len=s.lp.getTotalLength();s.lb=$('#lb',s);
 s.name=mid(el(s,'<div class="bod t" style="font-size:150px;color:#17130f">BRAZZA</div>'));
 s.pin=el(s,`<svg viewBox="0 0 100 130" style="width:150px;left:-75px;top:-195px;filter:url(#boil)"><path d="M50 125C20 80 8 65 8 45a42 42 0 0 1 84 0c0 20-12 35-42 80z" fill="#c8a24a" stroke="#17130f" stroke-width="6"/><circle cx="50" cy="46" r="15" fill="#17130f"/></svg>`);
 s.lb2=mid(el(s,'<div class="hand t" style="font-size:112px;color:#17130f">Las Brisas</div>'));
 s.ph=[['../img/picanha.jpg',430,540],['../img/mesa.jpg',560,450],['../img/parrilla.jpg',420,540],['../img/postres.jpg',440,470]].map(a=>ph(s,...a));
 s.big=el(s,'<div style="inset:0;background:#000;overflow:hidden"><img src="../img/muro.jpg" style="height:1920px;left:-280px;top:0"></div>');},
 draw(s,t,c){const T=q(t,12);$('#tb').setAttribute('seed',1+Math.floor(t*7)%4);
 const k=io(P(t,.1,Math.max(.9,c[1]-.2)));s.lp.style.strokeDasharray=s.len;s.lp.style.strokeDashoffset=s.len*(1-k);
 s.lb.setAttribute('width',256*P(t,.5,.8));
 const m=io(P(t,c[4]-.35,.4));
 pos(s.logo,0,-40-60*m,0,mix(1+.05*io(P(t,c[3],.25))*(1-P(t,c[3]+.25,.25)),.62,m));
 s.cow.style.clipPath=`inset(0 0 0 ${100-100*out(P(T,c[2],.8))}%)`;s.bar.style.clipPath=`inset(0 ${100-100*out(P(T,c[2]+.2,.8))}% 0 0)`;
 s.cow.style.opacity=s.bar.style.opacity=1-m;
 pos(s.name,540,mix(900,905,1),0,1,P(t,c[0]+.7,.3)*(1-m));
 const pk=back(P(t,c[1],.45));const hide=P(t,c[2]-.05,.2);pos(s.pin,300,1190-500*(1-pk),0,1,(t>c[1]?1:0)*(1-hide));pos(s.lb2,610,1120,-3,1,P(t,c[1]+.25,.15)*(1-hide));
 [[300,700,-8],[715,650,6],[770,1030,9],[310,1090,-5]].forEach(([x,y,r],i)=>drop(s.ph[i],t,c[4]-.2+i*.2,x,y,r,i*17+4,1,[x<540?-900:900,-200],10));
 const g=P(t,c[5]-.1,.5);s.big.style.display=g>0?'block':'none';s.big.style.clipPath=`circle(${out(g)*1200}px at 540px 700px)`;
 const f=t-c[5]-.25,on=f<0?.25:f<.1?.9:f<.2?.35:f<.3?1:f<.38?.6:1.08;$('img',s.big).style.filter=`brightness(${on})`;
 pos($('img',s.big),0,0,0,mix(1.14,1,out(P(t,c[5],2.2))));}});

/* 3. Lupa sobre su Instagram y números gigantes */
esc.push({build(s){bg(s,'white.jpg');
 const G9=['picanha','fuego','mesa','postres','corte','salad','nachos','muro','parrilla','costilla','rosado','quesos'];
 const grid=()=>G9.map((n,i)=>`<img src="../img/${n}.jpg" style="left:${i%3*346}px;top:${Math.floor(i/3)*346}px;width:338px;height:338px;object-fit:cover">`).join('');
 s.g=el(s,`<div style="left:24px;top:190px;width:1032px;height:1376px">${grid()}</div>`);
 s.lens=el(s,`<div style="left:-215px;top:-215px;width:430px;height:430px;border-radius:50%;overflow:hidden;border:20px solid #17130f;box-shadow:0 20px 40px #0008,inset 0 0 0 7px #c8a24a;background:#fff"><div style="width:1032px;height:1376px;transform-origin:0 0">${grid()}</div></div>`);
 s.hdl=el(s,'<div style="left:-30px;top:190px;width:60px;height:290px;border-radius:30px;background:#17130f;border:6px solid #c8a24a;transform-origin:30px -190px"></div>');
 const sec=(b,col,n,w)=>{const d=el(s,`<div style="inset:0;background:url(a/${b}.jpg) center/cover"></div>`);d.n=el(d,`<div class="num t" style="font-size:470px;color:${col};letter-spacing:-.04em;left:0;right:0;text-align:center;top:330px">0</div>`);d.w=el(d,`<div class="t" style="font:900 84px Figtree;color:${col};left:0;right:0;text-align:center;top:215px">${w}</div>`);return d};
 s.a=sec('gold','#17130f',20,'tipos de carne');s.b=sec('black','#dcb963',40,'en el salad bar');s.c=sec('white','#8a2f14',15,'postres caseros');
 s.sk=[...Array(6)].map((_,i)=>mid(cutw(s.a,['picanha','bacon','corte'][i%3],[230,170,220][i%3])));
 s.bw=[...Array(10)].map((_,i)=>mid(cutw(s.b,'s'+(i%5+1),290)));
 s.ck=[...Array(7)].map((_,i)=>mid(cutw(s.c,'p'+[2,1,3,4,5,2,1][i],[430,400,360,330,300,270,240][i])));},
 draw(s,t,c){const u=t/(c[1]||1),x=540+270*Math.sin(u*5.2),y=620+330*u+110*Math.cos(u*6),Z=1.75;
 pos(s.g,0,-60*u);pos(s.lens,x,y);const gx=x-24,gy=y-190+60*u;$('div',s.lens).style.transform=`translate(${195-gx*Z}px,${195-gy*Z}px) scale(${Z})`;s.hdl.style.transform=`translate(${x}px,${y}px) rotate(-38deg)`;
 const show=(d,a,kind)=>{const k=out(P(t,a-.12,.35));d.style.display=k>0?'block':'none';d.style.clipPath=kind==='up'?`inset(${100-100*k}% 0 0 0)`:kind==='c'?`circle(${k*1200}px at ${x}px ${y}px)`:`inset(0 0 0 ${100-100*k}%)`};
 show(s.a,c[1],'c');show(s.b,c[2],'side');show(s.c,c[3],'up');
 [[s.a,20,1],[s.b,40,2],[s.c,15,3]].forEach(([d,n,i])=>{const k=P(q(t,20),c[i]+.05,.8);d.n.innerHTML='<i style="font:900 .5em/1 Figtree;vertical-align:.3em">+</i>'+Math.round(n*out(k));pos(d.n,0,0,0,k<1?1:1+.07*(1-P(t,c[i]+.85,.25)))});
 const T=q(t,9);
 s.sk.forEach((e,i)=>{const X=((i*250+(T-c[1])*330)%1500)-210;pos(e,X,1080+Math.abs(Math.sin(T*9+i))*-46,Math.sin(T*9+i)*8,.86)});
 s.bw.forEach((e,i)=>{const a=i/10*6.283+T*.55,k=back(P(T,c[2]+i*.06,.35));pos(e,540+400*Math.cos(a),1010+165*Math.sin(a),jit(i+Math.floor(T*4),2),k*(.82+.24*Math.sin(a)));e.style.zIndex=Math.round(50+40*Math.sin(a))});
 s.ck.forEach((e,i)=>drop(e,t,c[3]+.1+i*.16,540+jit(i,26),1235-i*62,jit(i+3,5),i*5+300,.95,[0,-1000],10));}});

/* 4. Historias regadas en 3D y marcador rojo */
esc.push({build(s){s.style.background='#0c0b0a';s.style.perspective='1600px';
 s.w=el(s,'<div style="left:0;top:0;width:1080px;height:1920px;transform-style:preserve-3d"></div>');
 s.k=['st-sal','st-rod','st-hora','st-pos','st-num'].map(n=>mid(el(s.w,`<div style="width:460px;height:800px;border-radius:26px;overflow:hidden;box-shadow:0 30px 60px #000c;border:2px solid #fff3"><img src="a/${n}.jpg" style="width:100%;left:0;top:0"></div>`)));
 const ring=(p,x,y,w,h)=>{const e=el(p,`<svg viewBox="0 0 300 120" preserveAspectRatio="none" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:visible"><path pathLength="1" d="M20 66C10 20 110 4 180 8c80 4 112 30 104 58-8 34-90 48-160 44C50 106 8 90 26 48 36 26 80 14 120 12" fill="none" stroke="#ff3b2f" stroke-width="7" stroke-linecap="round" stroke-dasharray="1" vector-effect="none"/></svg>`);return $('path',e)};
 s.r1=ring(s.k[2],55,235,320,200);s.r2=ring(s.k[4],110,385,240,110);
 s.q=mid(el(s,'<div class="bod t" style="font-size:142px;color:#fff">¿El problema?</div>'));
 s.s=el(s,'<div style="inset:0;background:url(a/white.jpg)"></div>');
 s.bar=mid(el(s.s,`<div style="width:920px;height:150px;border-radius:75px;background:#fff;border:5px solid #17130f;box-shadow:0 18px 30px #0003"><svg viewBox="0 0 40 40" style="left:38px;top:38px;width:68px"><circle cx="17" cy="17" r="12" fill="none" stroke="#17130f" stroke-width="4"/><path d="M26 26l10 10" stroke="#17130f" stroke-width="5" stroke-linecap="round"/></svg><div class="t" style="left:134px;top:43px;font:700 47px Figtree;color:#17130f"></div></div>`));
 s.tx=$('.t',s.bar);
 s.sad=mid(el(s.s,`<svg viewBox="0 0 300 330" style="width:470px;filter:url(#boil)"><g fill="none" stroke="#17130f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M40 20h150l70 70v210H40z" fill="#fff"/><path d="M190 20v70h70"/><circle cx="110" cy="165" r="9" fill="#17130f"/><circle cx="190" cy="165" r="9" fill="#17130f"/><path d="M105 240c20-32 70-32 90 0"/><path d="M205 185c10 16 12 26 0 32-12-6-10-16 0-32z" fill="#7cc4ea" stroke-width="5"/></g></svg>`));
 s.no=mid(el(s.s,'<div class="hand t" style="font-size:120px;color:#c22a1e">nada de nada</div>'));},
 draw(s,t,c){$('#tb').setAttribute('seed',1+Math.floor(t*7)%4);
 const full='¿El problema?';s.q.textContent=full.slice(0,Math.ceil(full.length*P(t,0,.5)));const o=P(t,c[1]-.1,.2);pos(s.q,540,760,0,1+o*.5,1-o);
 const H=[[250,420,-12,-120],[830,470,10,60],[540,820,-4,140],[220,1190,8,-40],[860,1150,-9,90]];
 const z1=io(P(t,c[2]-.2,.45)),z2=io(P(t,c[3]-.2,.45));
 s.k.forEach((e,i)=>{const [x,y,r,z]=H[i],k=out(P(t,c[1]-.1+i*.09,.6));pos(e,mix(540,x,k),mix(2300,y,k),r*k+(1-k)*90,1,k>0?1:0,`translateZ(${z}px) rotateY(${(1-k)*160+8*Math.sin(t*1.1+i)}deg)`);
  e.style.filter=`brightness(${1-.72*(i===2?z2:Math.max(z1-(i===4?z2:0),0))})`});
 const tg=[[540,760,1],[H[2][0],H[2][1],1.55],[H[4][0],H[4][1]-20,1.7]];const cam=z2>0?tg[1].map((v,i)=>mix(v,tg[2][i],z2)):tg[0].map((v,i)=>mix(v,tg[1][i],z1));
 s.w.style.transformOrigin='0 0';s.w.style.transform=`translate(540px,720px) rotate(${mix(0,mix(4,9,z2),z1)}deg) scale(${cam[2]}) translate(${-cam[0]}px,${-cam[1]}px)`;
 s.r1.style.strokeDashoffset=1-P(t,c[2]+.25,.45);s.r2.style.strokeDashoffset=1-P(t,c[3]+.35,.45);s.r1.style.opacity=t>c[2]+.25?1:0;s.r2.style.opacity=t>c[3]+.35?1:0;
 const w=out(P(t,c[4]-.15,.35));s.s.style.display=w>0?'block':'none';s.s.style.clipPath=`inset(0 0 ${100-100*w}% 0)`;
 const m='página web de Brazza',n=Math.floor(m.length*P(t,c[4]+.1,(c[5]-c[4])*.75));s.tx.textContent=m.slice(0,n)+(Math.floor(t*4)%2?'|':'');
 const e=t-c[5];pos(s.bar,540+(e>0&&e<.45?Math.sin(e*60)*22*(1-e/.45):0),420);
 drop(s.sad,t,c[5]+.1,540,800,0,44,1,[0,900],10);pos(s.no,540,1140,-5,back(P(t,c[5]+.55,.3)),t>c[5]+.55?1:0);}});

/* 5. Dibujito a mano con línea que tiembla y notas adhesivas */
esc.push({build(s){s.style.background='#f3c94f';
 s.m=mid(el(s,`<svg viewBox="0 0 600 640" style="width:820px;filter:url(#boil)"><g fill="none" stroke="#17130f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
 <path d="M110 640c0-150 70-210 190-210s190 60 190 210" fill="#fff"/><circle cx="300" cy="250" r="165" fill="#fff"/>
 <path d="M150 190c20-110 90-140 160-135 80 2 140 50 150 125-60-10-90-40-110-70-40 60-130 75-200 80z" fill="#17130f"/>
 <g id="ey"><circle cx="240" cy="265" r="11" fill="#17130f"/><circle cx="365" cy="265" r="11" fill="#17130f"/></g>
 <path id="mo" d="M255 335q48 0 96 0"/><path id="dr" d="M350 345c14 26 14 40 0 46-14-6-14-20 0-46z" fill="#8ed0f0" stroke-width="6"/>
 <g id="fk"><path d="M60 640V400M30 300v60c0 50 60 50 60 0v-60M60 300v60"/></g><g id="kn"><path d="M540 640V300c40 30 46 110 0 150"/></g></g></svg>`));
 s.th=el(s,`<svg viewBox="0 0 560 330" style="left:270px;top:170px;width:640px;filter:url(#boil)"><path d="M90 250c-70-10-80-100-10-120 0-80 110-110 160-60 50-60 170-40 180 40 90-6 110 110 20 135-60 40-140 20-170 5-50 25-130 25-180 0z" fill="#fff" stroke="#17130f" stroke-width="8"/></svg>`);
 s.tf=mid(cutw(s,'picanha',150));
 const I=['<circle cx="60" cy="55" r="17" fill="#17130f"/><path d="M5 55C30 10 90 10 115 55 90 100 30 100 5 55z"/>','<circle cx="60" cy="55" r="48"/><path d="M60 24v33l22 14"/>','<path d="M12 22h96v82H12zM12 46h96M36 8v24M84 8v24M38 74l16 16 30-32"/>'];
 s.n=[['Ver la|comida','#fff'],['Saber si|está abierto','#ffb199'],['Reservar|rápido','#b9e3c6']].map(([w,c],i)=>mid(el(s,`<div class="cut" style="width:500px;height:350px;background:${c};border-radius:4px 4px 60px 4px/4px 4px 22px 4px"><svg viewBox="0 0 120 112" style="left:36px;top:112px;width:136px"><g fill="none" stroke="#17130f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${I[i]}</g></svg><div class="hand" style="left:194px;top:112px;font-size:54px;color:#17130f;white-space:nowrap">${w.replace('|','<br>')}</div></div>`)));},
 draw(s,t,c){$('#tb').setAttribute('seed',1+Math.floor(t*7)%4);const T=q(t,8);
 const up=io(P(t,c[2]-.3,.4));pos(s.m,540,mix(1010,1560,up)+(1-out(P(t,0,.45)))*900,Math.sin(T*3)*1.5,1);
 const h=P(t,c[1]-.05,.2);$('#mo').setAttribute('d',h>.5?'M245 325q55 90 115 0z':'M255 335q48 0 96 0');$('#mo').style.fill=h>.5?'#c2452f':'none';$('#dr').style.opacity=h;$('#dr').style.transform=`translateY(${(T*70)%60}px)`;
 $('#ey').style.transform=`translateY(${-14*P(t,.4,.2)}px) scaleY(${t%2.1<.1?.15:1})`;$('#ey').style.transformOrigin='300px 265px';
 const b=h>.5?Math.abs(Math.sin(T*10))*-46:0;$('#fk').style.transform=`translateY(${b}px)`;$('#kn').style.transform=`translateY(${h>.5?-46-b:0}px)`;
 const k=back(P(t,.45,.4))*(1-up);pos(s.th,0,0,0,Math.max(k,0),k>0.02?1:0);pos(s.tf,585,345,90+jit(Math.floor(T*4),4),Math.max(k,0)*.85,k>.02?1:0);
 [[330,360,-6],[740,690,5],[350,1020,-4]].forEach(([x,y,r],i)=>drop(s.n[i],t,c[2+i]-.05,x,y,r,i*31+7,1,[x<540?-900:900,0],10));}});

/* 6 y 7. Teléfono con la página real */
const phone=(s,w,h)=>{const p=el(s,`<div class="phone" style="width:${w}px;height:${h}px;left:${-w/2}px;top:${-h/2}px"><div class="scr"><img class="p0" src="a/pg0.jpg"><img class="p1" src="a/pg1.jpg"></div></div>`);p.k=(w-40)/390;return p};
const scroll=(p,y)=>{p.querySelectorAll('.scr>img').forEach(i=>i.style.transform=`translateY(${-y*p.k}px)`)};
esc.push({build(s){s.style.background='#12100d';s.style.perspective='1700px';
 s.g=el(s,'<div style="inset:0;background:url(a/gold.jpg) center/cover"></div>');s.b=el(s,'<div style="inset:0;background:url(a/black.jpg) center/cover"></div>');
 s.dr=['g','b'].map((k,i)=>el(s[k],`<div style="left:0;top:1920px;width:1080px;height:260px">${[...Array(9)].map((_,j)=>`<div style="left:${j*120}px;top:-60px;width:122px;height:${120+rnd(j+i*20)*190}px;border-radius:0 0 61px 61px;background:url(a/${i?'black':'gold'}.jpg)"></div>`).join('')}</div>`));
 s.glow=el(s,'<div style="left:-100px;top:-200px;width:1280px;height:1500px;background:radial-gradient(closest-side,#dca94a66,#dca94a00)"></div>');
 s.lamp=[250,540,830].map((x,i)=>el(s,`<div style="left:${x-130}px;top:-40px;width:260px;height:${330+i%2*70}px;transform-origin:130px 0"><div style="left:127px;top:0;width:6px;height:${190+i%2*70}px;background:#000"></div><div style="left:0;bottom:0;width:260px;height:130px;border-radius:130px 130px 6px 6px;background:linear-gradient(#050505,#2a2319)"></div><div class="bu" style="left:6px;bottom:-18px;width:248px;height:40px;border-radius:50%;background:#fff3cf;box-shadow:0 20px 90px 30px #ffcf6b99"></div></div>`));
 s.p=phone(s,560,1150);s.ring=el(s.p,'<div style="border:6px solid #ffd21f;border-radius:40px;box-shadow:0 0 40px #ffd21f99"></div>');
 s.badge=mid(el(s,'<div class="t" style="font:900 74px Figtree;color:#12100d;background:#fff;border-radius:60px;padding:24px 46px 28px 100px;box-shadow:0 24px 60px #000c">Abierto ahora<div style="left:44px;top:56px;width:32px;height:32px;border-radius:50%;background:#2fae5b"></div></div>'));},
 draw(s,t,c){const fall=(e,d,a)=>{const k=io(P(t,a,.75));e.style.transform=`translateY(${-2250+2250*k}px)`};
 fall(s.g,0,-.45);fall(s.b,1,.25);
 const L=t-c[1];s.lamp.forEach((e,i)=>{const k=out(P(t,c[1]-.25+i*.1,.5)),l=L>.15+i*.13;e.style.transform=`translateY(${-480+480*k}px) rotate(${Math.sin(t*2.4+i)*5*Math.exp(-Math.max(L,0)*.5)}deg)`;$('.bu',e).style.cssText+=`;background:${l?'#fff3cf':'#4a4334'};box-shadow:${l?'0 20px 90px 30px #ffcf6b99':'none'}`});
 s.glow.style.opacity=.9*P(t,c[1]+.15,.4);
 const k=out(P(t,.6,.9)),z=io(P(t,c[2]-.1,.7)),sc=mix(.94,1.32,z);
 pos(s.p,540,mix(2300,mix(880,630,z),k),0,sc,1,`rotateY(${mix(-75,mix(-16+10*Math.sin(t*.9),0,z),k)}deg) rotateX(${mix(20,mix(5,0,z),k)}deg)`);
 scroll(s.p,mix(0,230,io(P(t,c[2]-.1,.7))));
 const K=s.p.k,r=P(t,c[3]-.1,.3);Object.assign(s.ring.style,{left:15+K*8+'px',top:15+(817-230-10)*K+'px',width:K*285+'px',height:K*48+'px',opacity:r,transform:`scale(${mix(1.5,1,out(r))})`});
 pos(s.badge,540,560,-3,back(P(t,c[3],.4)),t>c[3]?1:0);}});
esc.push({build(s){s.style.background='#c8a24a';bg(s,'gold.jpg');
 s.p=phone(s,620,1140);
 s.head=el($('.scr',s.p),'<img src="a/pg-head.png">');
 s.fl=['picanha','bacon','nachos'].map((n,i)=>mid(cutw(s,n,[250,190,370][i])));
 s.f=el(s,`<svg viewBox="0 0 100 130" style="left:-62px;top:-14px;width:190px;filter:drop-shadow(6px 14px 8px #0007)"><path d="M34 62V16c0-14 20-14 20 0v36l30 8c10 3 13 10 12 18l-6 34c-2 10-8 14-16 14H48c-8 0-12-4-16-10L10 88c-6-10 6-18 14-10z" fill="#fff" stroke="#17130f" stroke-width="5" stroke-linejoin="round"/></svg>`);
 s.tap=el(s,'<div style="left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:10px solid #fff"></div>');
 s.wa=el(s,'<div style="inset:0;background:#0d5c4d"><div style="inset:0;opacity:.13;background:radial-gradient(#fff 5px,#0000 6px) 0 0/70px 70px"></div></div>');
 s.bub=el(s.wa,'<div style="left:110px;top:250px;width:860px;background:#dcf8c6;color:#10261a;border-radius:36px 6px 36px 36px;padding:44px 48px;box-shadow:0 16px 30px #0005;font:700 47px/1.38 Figtree"></div>');
 s.L=['Hola Brazza, quiero hacer una reserva.','','Nombre: Valeria','Personas: 4','Fecha: sábado, 26 de diciembre','Hora: 20:00','','Se nos antoja: Picanha al espeto, Medallones al espeto, Nachos supremos'].map(x=>el(s.bub,`<div style="position:relative;min-height:26px">${x.replace(/^([^:]+:)/,'<b style="font-weight:900">$1</b>')}</div>`));
 s.pl=el(s.wa,'<svg viewBox="0 0 100 100" style="left:-90px;top:-90px;width:180px"><path d="M4 50L96 6 74 94 48 66z" fill="#fff" stroke="#10261a" stroke-width="5" stroke-linejoin="round"/><path d="M96 6L48 66v26l12-14" fill="#cfe9d8" stroke="#10261a" stroke-width="5" stroke-linejoin="round"/></svg>');},
 draw(s,t,c){const d=c[2]-c[1],tp=[.12,.42,.7].map(x=>c[1]+x*d);
 // desplazamiento: portada → catálogo → tres toques → formulario
 const Y=[[0,0],[.1,0],[c[1]*.45,1790],[c[1]-.1,2130],[tp[0]+.12,2130],[tp[1]-.1,2560],[tp[1]+.12,2560],[tp[2]-.1,4190],[tp[2]+.2,4190],[c[2]+.15,6800],[99,6800]];
 let y=0;for(let i=1;i<Y.length;i++)if(t>=Y[i-1][0]&&t<=Y[i][0]){y=mix(Y[i-1][1],Y[i][1],io(P(t,Y[i-1][0],Y[i][0]-Y[i-1][0])));break}
 scroll(s.p,y);const inn=out(P(t,0,.5));pos(s.p,540,735+(1-inn)*900,Math.sin(t*1.3)*.8,1);
 const K=s.p.k,X=x=>540-310+20+x*K,yy=v=>735-570+20+(v-y)*K;
 const pg=$('.p1',s.p);pg.style.opacity=t>c[2]-.1?1:0;
 const B=[[77,2590],[259,3000],[259,4592]];   // botones "Se me antoja" dentro de la página
 const ch=tp.map((a,i)=>t>a+.05?B[i]:0).filter(Boolean);pg.style.clipPath='none';
 if(t<=c[2]-.1&&ch.length){pg.style.opacity=1;pg.style.clipPath='path("'+ch.map(([x,v])=>{const a=(x-60)*K,b=(v-24)*K;return `M${a} ${b}h${120*K}v${48*K}h${-120*K}z`}).join('')+'")'}
 const hits=[...tp.map((a,i)=>[a,X(B[i][0]),yy(B[i][1])]),[c[2]+.45,X(110),yy(7090)],[c[2]+.45+(c[3]-c[2])*.35,X(270),yy(6993)],[c[3]-.12,X(195),yy(7357)]];
 let i=hits.findIndex(h=>t<h[0]+.16);if(i<0)i=hits.length-1;const h=hits[i],pv=i?hits[i-1]:[c[1]-.8,900,1500],mv=out(P(t,Math.max(pv[0]+.16,h[0]-.4),.36)),dn=1-Math.min(1,Math.abs(t-h[0])/.12);
 pos(s.f,mix(i?pv[1]:900,h[1],mv),mix(i?Math.min(pv[2],1500):1600,h[2],mv),-8,1-.14*dn,t>c[1]-.7?1:0);
 const last=[...hits].reverse().find(h=>t>=h[0]),r=last?P(t,last[0],.3):1;pos(s.tap,last?last[1]:0,last?last[2]:0,0,mix(.4,1.6,out(r)),1-r);
 [[180,430,-14],[900,520,12],[860,1030,-7]].forEach(([x,v,ro],i)=>{const a=tp[i]+.08,T=q(t,12),k=P(T,a,.4),off=io(P(t,c[2]+.1,.4));pos(s.fl[i],mix(hits[i][1],x,back(k))+(x<540?-1:1)*600*off,mix(hits[i][2],v,back(k)),ro+jit(i+Math.floor(T*4),2),mix(.2,1,back(k)),T>=a?1:0)});
 const w=out(P(t,c[3]-.02,.5));s.wa.style.display=w>0?'block':'none';s.wa.style.clipPath=`circle(${w*1700}px at ${hits[5][1]}px ${hits[5][2]}px)`;
 const D=Math.max(.6,c[4]-c[3]);let nn=0;s.L.forEach((e,i)=>{const a=c[3]+.25+i*D/9,k=P(t,a,.18);e.style.display=k>0?'block':'none';e.style.opacity=k;e.style.transform=`translateX(${(1-out(k))*60}px)`});
 pos(s.bub,(1-out(P(t,c[3]+.1,.35)))*300,0,0,1,P(t,c[3]+.1,.2));
 const f=P(t,c[4]+.1,.9);pos(s.pl,mix(180,1250,io(f)),1230-520*Math.sin(f*1.9)*f,mix(10,-22,f),1.1,f>0?1:0);}});

/* 8. Videojuego en pixel art */
const SP={cel:['.1111111.','1222222 1'.replace(' ','2'),'123333321','124443321','124334321','124443321','124334321','124443321','123333321','122222221','122252221','.1111111.'],q:['.111.','1...1','...1.','..1..','.....','..1..'],tick:['....1','...11','1.11.','111..','.1...'],link:['.111....','1...1...','1..111..','.11..11.','..111..1','...1...1','....111.']};
esc.push({build(s){s.style.background='#1a1233';s.cv=el(s,'<canvas width="135" height="240" style="left:0;top:0;width:1080px;height:1920px;image-rendering:pixelated"></canvas>');s.x=s.cv.getContext('2d');
 const tx=(h,z,col,x='')=>mid(el(s,`<div class="pix t" style="font-size:${z}px;color:${col};text-align:center;${x}">${h}</div>`));
 s.t0=tx('¿En qué<br>les ayuda?',124,'#ffd866');s.st=tx('NIVEL 1',56,'#8be9c0');s.sc=tx('',64,'#fff');
 s.bb=['¿Horario?','¿Precio?','¿Dónde es?','¿Abren hoy?','¿Reservo?','¿Horario?'].map(w=>tx(w,50,'#1a1233','background:#fff;padding:20px 26px 26px;box-shadow:0 10px 0 #b9b1dd'));
 s.tk=el(s,`<div class="pix" style="left:190px;top:330px;width:700px;height:810px;background:#fff6dc;color:#1a1233;box-shadow:0 0 0 10px #1a1233,0 0 0 20px #ffd866,0 40px 0 20px #0006"><div class="t" style="left:0;right:0;text-align:center;top:46px;font-size:80px;font-weight:700">RESERVA</div>${['Nombre','Personas','Fecha','Hora','Antojos'].map((w,i)=>`<div class="t" style="left:150px;top:${200+i*112}px;font-size:66px">${w}</div>`).join('')}</div>`);
 s.url=tx('brazza / menú',76,'#1a1233','background:#fff;padding:34px 44px 44px 130px;box-shadow:0 0 0 10px #1a1233,0 0 0 20px #8be9c0');
 s.go=['Instagram','WhatsApp','Google','QR'].map((w,i)=>tx(w,62,'#1a1233',`background:${['#ff8fb8','#7fe39a','#8cc6ff','#ffd866'][i]};padding:26px 34px 34px;box-shadow:0 10px 0 #0007`));
 s.up=tx('¡NIVEL SUPERADO!',80,'#ffd866');},
 draw(s,t,c){const x=s.x,T=q(t,12);x.fillStyle='#1a1233';x.fillRect(0,0,135,240);
 for(let i=0;i<70;i++){x.fillStyle=rnd(i+Math.floor(T*3))>.8?'#fff':'#6a5bb0';x.fillRect(Math.floor(rnd(i)*135),Math.floor((rnd(i+99)*240+T*(4+rnd(i)*22))%240),1,1)}
 const spr=(m,X,Y,z,pal)=>m.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=pal[ch];x.fillRect(Math.round(X)+i*z,Math.round(Y)+j*z,z,z)}}));
 const pal={1:'#000',2:'#c8a24a',3:'#12100d',4:'#ffd866',5:'#000'};
 const vis=(e,on)=>e.style.display=on?'block':'none';
 vis(s.t0,t<c[1]-.05);pos(s.t0,540,mix(-200,620,back(P(T,.2,.45))),0,1);if(t<c[1]-.05)spr(SP.cel,67-18,110+Math.round(Math.sin(T*6)*2),4,pal);
 const lv=t<c[2]?1:t<c[3]?2:3;s.st.textContent='NIVEL '+lv;vis(s.st,t>c[1]-.05);mid(s.st);pos(s.st,540,215);
 // nivel 1: las preguntas repetidas caen y el celular las borra
 const a=t>c[1]-.05&&t<c[2]-.05,D=c[2]-c[1];const X=[230,800,450,810,270,560];let hit=0,px=540;
 s.bb.forEach((e,i)=>{const h=c[1]+.35+i*(D-.6)/6,dead=T>=h;if(dead)hit++;vis(e,a&&!dead);if(!dead&&px===540&&a)px=X[i];pos(e,X[i],330+i%3*150+(T-c[1])*70,0,1);
  if(a&&dead&&T<h+.3){const k=(T-h)/.3;for(let j=0;j<14;j++){x.fillStyle=j%2?'#ffd866':'#fff';const an=j/14*6.28;x.fillRect(X[i]/8+Math.cos(an)*k*22,(330+i%3*150+(h-c[1])*70)/8+Math.sin(an)*k*16,2,2)}}
  if(a&&!dead&&h-T<.2){x.fillStyle='#8be9c0';x.fillRect(X[i]/8,mix((330+i%3*150)/8+14,132,(h-T)/.2),2,8)}});
 if(a)spr(SP.cel,px/8-9,128,2,pal);vis(s.sc,a);s.sc.textContent='preguntas: '+(6-hit);mid(s.sc);pos(s.sc,540,1270);
 const b=t>c[2]-.05&&t<c[3]-.05;vis(s.tk,b);pos(s.tk,0,Math.round((1-back(P(T,c[2]-.05,.4)))*-1200/8)*8);
 s.cv.style.zIndex=b?5:0;if(b){x.clearRect(0,0,135,240);x.fillStyle='#1a1233';for(let i=0;i<5;i++){x.fillStyle='#1a1233';x.fillRect(28,66.5+i*14|0,10,10);x.fillStyle='#fff6dc';x.fillRect(29,(66.5+i*14|0)+1,8,8);if(T>c[2]+.45+i*.24)spr(SP.tick,31,(66+i*14)+1,2,{1:'#1c9c58'})}}
 s.style.background='#1a1233';
 const d=t>c[3]-.05;vis(s.url,d);pos(s.url,540,mix(-200,480,back(P(T,c[3]-.05,.4))));
 if(d){s.cv.style.zIndex=5;x.clearRect(0,0,135,240);if(T>=c[3]+.3)spr(SP.link,(540-s.url.offsetWidth/2)/8+4,56,1,{1:'#1c9c58'});}
 s.go.forEach((e,i)=>{const h=c[4]-.1+i*.16,k=out(P(T,h,.35)),g=[[290,760],[780,760],[290,980],[780,980]][i];vis(e,d&&T>=h);pos(e,Math.round(mix(540,g[0],k)/8)*8,Math.round(mix(480,g[1],k)/8)*8)});
 vis(s.up,T>c[4]+.85&&Math.floor(T*5)%3>0);pos(s.up,540,1190);}});

/* 9. Vuelve el collage */
esc.push({build(s){bg(s,'black.jpg');s.disc=mid(el(s,'<div style="width:960px;height:960px;border-radius:50%;background:url(a/gold.jpg);filter:url(#rough)"></div>'));
 s.r=['picanha','p2','corte','s2','nachos','p1','bacon','s1'].map((n,i)=>mid(cutw(s,n,[210,280,200,290,330,280,150,290][i])));
 s.p=ph(s,'../img/portada.jpg',430,540,'70% 40%');s.lo=el(s,'<div style="left:-215px;top:-270px;width:430px;height:540px;background:#12100d;border:22px solid #fbf8f0;box-shadow:4px 14px 22px #0008"><img src="../img/logo.png" style="width:210px;left:88px;top:80px;filter:invert(1)"><div class="bod t" style="left:0;right:0;text-align:center;top:345px;font-size:76px;color:#fff">BRAZZA</div></div>');
 s.q=mid(el(s,'<div class="bod" style="font-size:128px;text-align:center;padding:24px 50px 42px;white-space:nowrap;background:url(a/white.jpg);color:#17130f;clip-path:polygon(0 4%,30% 0,70% 3%,100% 0,99% 50%,100% 97%,60% 100%,25% 96%,1% 100%)">¿La hacemos<br>juntos?</div>'));
 s.n=mid(el(s,'<div class="hand cut" style="font-size:96px;line-height:1.05;padding:40px 50px;background:#ffd84a;color:#1b1710;white-space:nowrap">No paro hasta<br>que respondan</div>'));
 s.let=[...'DÍA41'].map((c,i)=>mid(el(s,`<div class="${i>2?"num":"bod"} cut" style="font-size:${i>2?430:210}px;padding:14px 34px 30px;color:${i%2?'#17130f':'#f5eedd'};background:url(a/${i%2?'white':'black'}.jpg);clip-path:polygon(${2+i}% 2%,98% ${i+1}%,99% 97%,${1+i}% 99%)">${c}</div>`)));},
 draw(s,t,c){const T=q(t,8),z=Math.floor(T*4),e=P(T,c[2]-.15,.5);pos(s.disc,540,740,z*7,mix(1,1.9,io(e)));
 s.r.forEach((o,i)=>{const a=i/8*6.283+T*.45,k=back(P(T,.05+i*.06,.4)),R=mix(1,2.3,io(e));pos(o,540+425*R*k*Math.cos(a),740+470*R*k*Math.sin(a),jit(i+z,3)+Math.sin(a)*8,.95,1-e)});
 pos(s.lo,540,690+jit(z,3),-4+jit(z+5,1)-e*60,mix(1,.2,e),1-e);s.p.style.display='none';
 drop(s.q,t,.45,540,1085,-3,9,1,[1100,0]);if(e>0)s.q.style.opacity=1-e;
 drop(s.n,t,c[1]-.05,600,400,6,77,1,[0,-900]);if(e>0)s.n.style.opacity=1-e;
 [[290,420,-6],[530,410,4],[770,425,-4],[340,850,-5],[745,860,6]].forEach(([x,y,r],i)=>drop(s.let[i],t,c[2]+i*.09,x,y,r,i*13+400,1,[0,-1100]));}});

/* Línea de tiempo: usa tiempos.json si existe (voz real); si no, estima por largo de frase */
async function boot(){
 G=await(await fetch('guion.json')).json();const root=document.getElementById('st');let tm=null;try{const r=await fetch('tiempos.json');if(r.ok)tm=await r.json()}catch{}
 let T=0;G.forEach((g,i)=>{const w=g.frases.map(f=>Math.max(.95,f.replace(/[*|…]/g,'').length*.066)+(/[.?…]$|fotos$/.test(f)?.15:0));
  g.c=[];let k=tm?tm[i].inicio:T;starts.push(k);if(tm){g.c=tm[i].frases.map((x,n)=>n?x-k:0);T=tm[i].fin}else{for(const d of w){g.c.push(T-k);T+=d}T+=i===G.length-1?1.6:.35}});TOTAL=T;
 await document.fonts.load('700 20px "Bodoni Moda"');await Promise.all(['900 20px Figtree','800 20px Figtree','20px Silkscreen','700 20px Silkscreen','20px "Gochi Hand"'].map(f=>document.fonts.load(f)));
 esc.forEach(e=>{e.s=document.createElement('div');e.s.className='sc';e.s.style.display='block';root.insertBefore(e.s,document.getElementById('px'));e.build(e.s)});
 await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.error('img',i.src))));
 esc.forEach(e=>{e.s.querySelectorAll('.cut,.ph').forEach(x=>{if(x.style.left.startsWith('-')||x.tagName==='IMG')mid(x)})});
 window.TOTAL=TOTAL;window.starts=starts;window.ready=true}
// transiciones de entrada de cada escena
const TR=['','tear','iris','cut','tear','drip','iris','pixel','pixel'];
function render(t){t=Math.min(t,TOTAL-.001);let i=starts.findLastIndex(s=>t>=s-1e-6);
 esc.forEach((e,j)=>{const L=t-starts[j],on=j===i||(j===i-1&&t-starts[i]<.55&&TR[i]!=='cut'&&TR[i]!=='pixel');e.s.style.display=on?'block':'none';if(!on)return;e.s.style.zIndex=j;e.s.style.clipPath='none';
  if(j===i&&L<.55){const k=TR[i];if(k==='tear'){const p=out(P(q(L,14)+.07,0,.5))*2100-90;const z=[...Array(19)].map((_,n)=>`${n*60}px ${p+jit(n*3+i,46)}px`).join(',');e.s.style.clipPath=`polygon(0 -10px,1080px -10px,1080px ${p}px,${z.split(',').reverse().join(',')})`}
   if(k==='iris')e.s.style.clipPath=`circle(${out(P(L+.03,0,.55))*1250}px at 540px 760px)`}
  e.draw(e.s,L,G[j].c)});
 const cx=document.getElementById('px').getContext('2d');cx.clearRect(0,0,9,16);
 [7,8].forEach(j=>{const L=t-starts[j];if(Math.abs(L)<.3){const k=1-Math.abs(L)/.3;for(let n=0;n<144;n++)if(rnd(n+5)<k*1.35){cx.fillStyle=['#ffd866','#1a1233','#c8a24a','#12100d'][n*7%4];cx.fillRect(n%9,Math.floor(n/9),1,1)}}});
 const g=G[i],L=t-starts[i],f=g.c.findLastIndex(x=>L>=x-1e-6),h=(g.frases[Math.max(f,0)]).replace(/\*([^*]+)\*/g,(_,a)=>a.split('|').map(x=>`<em>${x}</em>`).join('|')).replace('|','<br>');
 const cp=document.getElementById('cap');cp.innerHTML=`<span>${h}</span>`;const a=P(L,g.c[Math.max(f,0)],.12);cp.style.transform=`scale(${mix(.94,1,a)})`;}
boot();
