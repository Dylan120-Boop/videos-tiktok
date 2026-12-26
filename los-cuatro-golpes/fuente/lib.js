import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
const mc={};export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]??=new T.MeshStandardMaterial({color:c,roughness:.75,...o})};
export const add=(p,geo,c,x=0,y=0,z=0,o)=>{const m=new T.Mesh(geo,typeof c==='string'?M(c,o):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
export const box=(p,w,h,d,c,x,y,z,r=.04)=>add(p,new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),c,x,y,z);
export const cyl=(p,a,b,h,c,x,y,z,n=24)=>add(p,new T.CylinderGeometry(a,b,h,n),c,x,y,z);
export const sph=(p,r,c,x,y,z)=>add(p,new T.SphereGeometry(r,24,16),c,x,y,z);
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
export const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const pop=(x,a,d=.35)=>{x=(x-a)/d;if(x<=0)return 0;if(x>=1)return 1;const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
export const lerp=(a,b,k)=>a+(b-a)*k;
export const sign=(p,txt,w,h,bg,fg,x,y,z,font=90)=>{const c=document.createElement('canvas');c.width=512;c.height=512*h/w;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,c.height);g.fillStyle=fg;g.font=`800 ${font}px Baloo`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,c.height/2+6);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=add(p,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.8}),x,y,z);return m};

const F4=(p,a,b,h,c,x,y,z,dz=.62)=>{const k=add(p,new T.CylinderGeometry(a*1.414,b*1.414,h,4,1).rotateY(Math.PI/4).toNonIndexed(),c,x,y,z);k.geometry.computeVertexNormals();k.scale.z=dz;return k};
const headG=(()=>{const r=.29,h=.56,e=.085,p=[new T.Vector2(0,0)];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push(new T.Vector2(r-e+Math.sin(a)*e,e-Math.cos(a)*e))}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push(new T.Vector2(r-e+Math.cos(a)*e,h-e+Math.sin(a)*e))}p.push(new T.Vector2(0,h));return new T.LatheGeometry(p,40)})();
// ---------- personajes ----------
export function P(parent,o={}){
  const g=grp(parent,o.x,o.y,o.z);g.rotation.y=o.ry||0;const s=o.s||1;g.scale.setScalar(s);
  const skin=o.skin||'#d99a6c',up=grp(g);const L0=.42;
  const legs=[-1,1].map(d=>{const l=grp(g,d*.147,0,0);const m=box(l,.285,1,.29,o.pants||'#3b4a6b',0,-.5,0,.02);const f=box(l,.292,.13,.3,o.shoe||'#3a2a22',0,-1,.004,.02);return{l,m,f}});
  if(o.robe){o._r=F4(g,.31,.4,1,o.robe,0,.5,0,.72)}
  if(o.skirt){o._s=F4(up,.31,.43,.36,o.skirt,0,-.1,0,.7);F4(up,.437,.442,.05,o.trim||'#ffd24a',0,-.27,0,.7)}
  const torso=box(up,.6,.6,.3,o.shirt||'#e8a33d',0,.29,0,.025);
  const arms=[-1,1].map(d=>{const a=grp(up,d*.437,.46,0);box(a,.262,.46,.28,o.sleeve||o.shirt||'#e8a33d',0,-.1,0,.025);box(a,.258,.17,.275,skin,0,-.4,0,.025);return a});
  const head=grp(up,0,.59,0);add(head,headG,skin);
  
  const pup=[];const eyes=[-1,1].map(d=>{const e=grp(head,d*.118,.325,.262);e.rotation.y=d*.3;const w=sph(e,.082,'#ffffff',0,0,0);w.scale.set(.86,1.08,.24);const q=grp(e,0,-.004,.016);const i=sph(q,.047,o.iris||'#5b3417',0,0,0);i.scale.set(.95,1.12,.26);const p=sph(q,.028,'#120c0a',0,0,.007);p.scale.set(.95,1.15,.3);const h=sph(q,.013,M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.8}),.014,.022,.014);[w,i,p,h].forEach(k=>k.castShadow=false);pup.push(q);return e});
  const hc=o.hair||'#2a1a12';
  const brows=[-1,1].map(d=>box(head,.115,.028,.03,o.brow||hc,d*.125,.462,.272,.01));
  const mouths={};const arc=(r,a,rot,y)=>{const m=add(head,new T.TorusGeometry(r,.016,8,20,a),'#6b2a22',0,y,.293);m.rotation.z=rot;return m};
  mouths.smile=arc(.1,2.4,Math.PI+.37,.19);mouths.sad=arc(.09,2.2,.47,.06);mouths.flat=box(head,.15,.028,.02,'#6b2a22',0,.13,.288,.01);
  mouths.o=sph(head,.05,'#5a1f1a',0,.12,.28);mouths.o.scale.z=.4;
  mouths.grin=grp(head,0,.13,.283);mouths.grin.scale.x=.82;box(mouths.grin,.26,.1,.02,'#fff',0,0,0,.03);box(mouths.grin,.26,.012,.024,'#999',0,0,.002,.004);[-.07,0,.07].forEach(x=>box(mouths.grin,.01,.1,.024,'#999',x,0,.002,.004));
  mouths.open=sph(head,.085,'#5a1f1a',0,.12,.27);mouths.open.scale.set(1.1,.8,.35);
  const face=n=>{for(const k in mouths)mouths[k].visible=k===n};face(o.face||'smile');
  // pelo / sombreros
  if(o.style!=='bald'&&!o.chullo){const h=box(head,.66,.2,.64,hc,0,.54,-.01,.05);box(head,.66,.46,.24,hc,0,.36,-.21,.05)}
  if(o.style==='bald')[-1,1].forEach(d=>box(head,.1,.22,.36,hc,d*.275,.33,-.06,.03));
  if(o.style==='bun')sph(head,.17,hc,0,.74,-.12);
  if(o.style==='long'){box(head,.86,.95,.3,hc,0,.2,-.2,.14);[-1,1].forEach(d=>box(head,.13,.8,.3,hc,d*.37,.2,-.02,.06));const f=box(head,.16,.05,.05,'#ff5d8f',.27,.6,.28,.02);sph(head,.05,'#ffd24a',.27,.6,.31)}
  if(o.fem){[-1,1].forEach(d=>{const e=box(head,.045,.016,.02,'#1a1410',d*.2,.385,.236,.005);e.rotation.z=-d*.3;sph(head,.035,'#ffd24a',d*.3,.14,.06);const k=sph(head,.045,'#e8806a',d*.18,.21,.232);k.scale.z=.25;k.castShadow=false});}
  if(o.style==='braids')[-1,1].forEach(d=>{for(let i=0;i<5;i++)sph(head,.07-.004*i,hc,d*.33,.12-i*.105,.02);sph(head,.045,'#e8437a',d*.33,-.42,.02)});
  if(o.style==='spiky')for(let i=0;i<6;i++){const c=add(head,new T.ConeGeometry(.09,.22,8),hc,-.24+i*.096,.7,.05);c.rotation.z=.4-i*.16}
  if(o.bowler){cyl(head,.4,.4,.035,'#4a2c1c',0,.63,0);const b=sph(head,.27,'#4a2c1c',0,.66,0);b.scale.y=.95;cyl(head,.275,.275,.05,'#2a1710',0,.68,0)}
  if(o.straw){cyl(head,.52,.55,.04,'#e6c67a',0,.6,0);cyl(head,.24,.3,.24,'#e6c67a',0,.72,0);cyl(head,.297,.303,.06,'#b2452c',0,.65,0)}
  if(o.saturno){cyl(head,.58,.58,.045,'#1b1a22',0,.6,0,40);const b=sph(head,.32,'#1b1a22',0,.62,0);b.scale.y=.75;cyl(head,.325,.325,.05,'#7a1f3a',0,.65,0)}
  if(o.chullo){const hh=grp(head,0,.065,0);const b=add(hh,new T.SphereGeometry(.39,28,16,0,7,0,1.6),'#d8352f',0,.4,-.01);b.scale.set(1,1.1,.92);
    cyl(hh,.392,.392,.06,'#ffd24a',0,.44,-.01).scale.z=.93;cyl(hh,.36,.375,.05,'#1fa39a',0,.56,-.01).scale.z=.93;cyl(hh,.327,.345,.04,'#fff3d6',0,.66,-.01).scale.z=.93;
    [-1,1].forEach(d=>{box(hh,.07,.3,.26,'#d8352f',d*.37,.26,-.02,.03);box(hh,.075,.05,.27,'#ffd24a',d*.37,.2,-.02,.02);cyl(hh,.015,.015,.2,'#ffd24a',d*.37,.03,-.02);sph(hh,.045,'#1fa39a',d*.37,-.08,-.02)});sph(hh,.09,'#ffd24a',0,.86,-.01)}
  if(o.poncho){F4(up,.325,.36,.5,o.poncho,0,.33,0,.62);[['#ffd24a',.13],['#d8352f',.2],['#fff3d6',.27]].forEach(([q,y])=>{const r=.36-(y-.08)/.5*.035+.006;F4(up,r,r+.003,.045,q,0,y,0,.62)})}
  if(o.glasses)[-1,1].forEach(d=>{add(head,new T.TorusGeometry(.1,.012,8,24),'#c9a24a',d*.118,.325,.3)}),box(head,.08,.015,.015,'#c9a24a',0,.34,.32,.005);
  if(o.stache)box(head,.24,.06,.05,hc,0,.2,.29,.01);
  if(o.collar){box(up,.2,.07,.03,'#ffffff',0,.54,.165,.01);box(up,.05,.2,.02,'#d9b65a',0,.27,.18,.01);box(up,.13,.05,.02,'#d9b65a',0,.31,.18,.01)}
  if(o.veil){const v=add(head,new T.CylinderGeometry(.38,.62,1.15,24,1,true,Math.PI*.55,Math.PI*.9),new T.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.75,side:2}),0,.1,0);for(let i=0;i<7;i++)sph(head,.06,i%2?'#ff9db8':'#fff',Math.cos(i/6*Math.PI)*.32,.62+Math.sin(i/6*Math.PI)*.08,.14)}
  if(o.bow){[-1,1].forEach(d=>{const c=add(up,new T.ConeGeometry(.06,.1,8),'#c22',d*.06,.53,.19);c.rotation.z=d*Math.PI/2})}
  const me={g,up,pup,look(x,y=0,s=1){pup.forEach(q=>{q.position.x=x*.028;q.position.y=-.004+y*.03;q.scale.setScalar(s)})},wide(k){eyes.forEach(e=>e.scale.set(k,k,1))},head,arms,legs,eyes,brows,face,leg:L0,bob:Math.random,
    setLeg(L){me.leg=L;up.position.y=L;legs.forEach(({l,m,f})=>{l.position.y=L;m.scale.y=L;m.position.y=-L/2;f.position.y=-L+.06});if(o._r){o._r.scale.y=L+.1;o._r.position.y=(L+.1)/2+.03}},
    walk(t,sp=9,a=.6){const k=Math.sin(t*sp);legs[0].l.rotation.x=k*a;legs[1].l.rotation.x=-k*a;arms[0].rotation.x=-k*a;arms[1].rotation.x=k*a;up.position.y=me.leg+Math.abs(Math.cos(t*sp))*.04},
    idle(t,ph=0){up.scale.y=1+Math.sin(t*3+ph)*.012;head.rotation.z=Math.sin(t*1.7+ph)*.035;const b=((t+ph*1.3)%2.7)<.1?.12:1;eyes.forEach(e=>e.scale.y=b*(me.ek||1))},
    arm(i,x,z=0){arms[i].rotation.set(x,0,(i?1:-1)*-z*-1)},
    brow(a,y=0){brows.forEach((b,i)=>{b.rotation.z=(i?-1:1)*a;b.position.y=.462+y})},
    talk(t,on,rest='smile'){face(on&&(Math.sin(t*22)>-.1)?'open':rest)}};
  me.setLeg(o.leg||L0);me.arm(0,0,.03);me.arm(1,0,.03);return me}

export const C={ // elenco
 boy:o=>({chullo:1,poncho:'#1f7f86',sleeve:'#fff3d6',pants:'#6b4a33',skin:'#c98a5c',nose:'#b87548',leg:.26,...o}),
 cura:o=>({robe:'#22212b',shirt:'#22212b',pants:'#22212b',collar:1,saturno:1,glasses:1,style:'bald',hair:'#d8d4cc',brow:'#d8d4cc',skin:'#e3ab82',nose:'#d8906a',shoe:'#111',...o}),
 rosa:o=>({fem:1,skirt:'#c2347a',shirt:'#f3e3c8',bowler:1,style:'braids',skin:'#c78656',nose:'#b57245',...o}),
 mama:o=>({fem:1,skirt:'#e0703a',shirt:'#2f8f6b',style:'long',skin:'#cf9264',nose:'#bd7c50',...o}),
 abuela:o=>({fem:1,skirt:'#7a5aa8',shirt:'#b99ad6',style:'bun',hair:'#e6e2da',brow:'#cfcac0',glasses:1,skin:'#d3a07a',nose:'#c28a62',...o}),
 tomas:o=>({shirt:'#3f7fd1',style:'spiky',hair:'#5a2f18',pants:'#8a6a3c',leg:.28,skin:'#e0a878',nose:'#cf9062',...o}),
 nino:o=>({shirt:'#f4c430',style:'spiky',hair:'#1d1512',pants:'#2f5fa8',leg:.28,...o}),
};
export function dog(p,x,y,z,c='#c98a4a'){const g=grp(p,x,y,z);box(g,.34,.3,.62,c,0,.38,0,.03);const h=grp(g,0,.6,.32);box(h,.38,.36,.34,c,0,0,0,.03);box(h,.2,.15,.18,'#f0d9b5',0,-.06,.2,.02);sph(h,.045,'#1a1410',0,0,.3);[-1,1].forEach(d=>{sph(h,.032,'#1a1410',d*.09,.06,.17);box(h,.08,.24,.14,'#7a4a24',d*.2,.03,0,.04)});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(g,.12,.26,.12,c,a*.1,.13,b*.23,.02));const t=grp(g,0,.48,-.3);const q=cyl(t,.03,.045,.3,c,0,.12,-.05);q.rotation.x=-.5;return{g,h,t}}

// ---------- decorados ----------
export function sky(s,a='#3fa0e8',b='#cdeeff'){const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;s.background=t;s.fog=new T.Fog(b,45,130)}
export function light(s,{sun='#fff1d6',i=3,amb=1.5,pos=[8,14,10],sky:sk='#cfe8ff',gr='#b89a78',r=14,at=[0,0,0]}={}){const l=new T.DirectionalLight(sun,i);l.position.set(at[0]+pos[0],at[1]+pos[1],at[2]+pos[2]);l.target.position.set(...at);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:70});l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=4;s.add(l,l.target,new T.HemisphereLight(sk,gr,amb));return l}
export function house(p,x,z,ry,col,w=4,h=3.2,d=4){const g=grp(p,x,0,z);g.rotation.y=ry;box(g,w,h,d,col,0,h/2,0,.06);const r=add(g,new T.CylinderGeometry(.01,d*.78,1.3,4,1),'#c4562f',0,h+.6,0);r.rotation.y=Math.PI/4;r.scale.x=w/d;box(g,w+.1,.35,d+.1,'#8a5a3c',0,.17,0);box(g,.9,1.8,.1,'#5a3a24',0,.9,d/2+.03);[-1,1].forEach(q=>{box(g,.95,1.05,.1,'#fff3d6',q*w*.32,1.8,d/2+.02);box(g,.75,.85,.12,'#4f88a8',q*w*.32,1.8,d/2+.03);box(g,1.05,.16,.28,'#7a4a2a',q*w*.32,1.22,d/2+.12);[-.3,0,.3].forEach((k,i)=>sph(g,.13,['#ff5d6c','#ffd24a','#ff8fc0'][i],q*w*.32+k,1.38,d/2+.14))});return g}
export function tree(p,x,z,s=1){const g=grp(p,x,0,z);g.scale.setScalar(s);cyl(g,.16,.22,1.4,'#7a5232',0,.7,0);[[1.5,2.1],[2.15,1.6],[2.8,1.05]].forEach(([y,w],i)=>box(g,w,.62,w,i%2?'#5aa845':'#4a9a3e',0,y,0,.03))}
export function church(p){const g=grp(p);const w='#fbf1dc',t='#e2a640';
 box(g,8,7,12,w,0,3.5,-7.5,.05);const r=add(g,new T.CylinderGeometry(4.9,4.9,12.4,3,1),'#c4562f',0,8.2,-7.5);r.rotation.set(Math.PI/2,0,0);r.rotation.x=-Math.PI/2;r.scale.set(1,1,.6);
 box(g,3.4,9.6,3.4,w,0,4.8,0,.05);box(g,3.8,.35,3.8,t,0,9.75,0);const pil=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>box(g,.5,3,.5,w,a*1.45,11.3,b*1.45));box(g,3.8,.4,3.8,t,0,12.95,0);
 const d=add(g,new T.SphereGeometry(1.75,28,14,0,7,0,1.57),'#c4562f',0,13.1,0);cyl(g,.05,.05,1.1,'#d9b65a',0,15.3,0);box(g,.6,.08,.08,'#d9b65a',0,15.5,0);
 const bell=grp(g,0,12.7,-.3);cyl(bell,.22,.5,.7,'#d9a93a',0,-.55,0);cyl(bell,.52,.55,.09,'#d9a93a',0,-.92,0);sph(bell,.1,'#7a5a1a',0,-1,0);
 box(g,1.7,2.9,.2,'#6b3f22',0,1.45,1.7,.05);const a=cyl(g,.85,.85,.2,'#6b3f22',0,2.9,1.7);a.rotation.x=Math.PI/2;const o=add(g,new T.TorusGeometry(.95,.1,10,24,Math.PI),t,0,2.9,1.78);[-1,1].forEach(q=>box(g,.18,2.9,.2,t,q*.95,1.45,1.76));
 const c=cyl(g,.75,.75,.12,'#fff',0,6.9,1.72);c.rotation.x=Math.PI/2;add(g,new T.TorusGeometry(.75,.09,8,30),t,0,6.9,1.78);box(g,.07,.5,.05,'#222',0,7.1,1.82);box(g,.36,.07,.05,'#222',.15,6.9,1.82);
 return{g,bell,pil}}
export function town(s,{noChurch}={}){const g=grp(s);const R=rng(7);
 const gr=add(g,new T.CircleGeometry(150,40),'#79b84f');gr.rotation.x=-Math.PI/2;gr.position.y=-.02;
 const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');q.fillStyle='#cdb592';q.fillRect(0,0,512,512);for(let y=0;y<8;y++)for(let x=0;x<8;x++){q.fillStyle=`hsl(34,${26+R()*12}%,${66+R()*13}%)`;q.beginPath();q.roundRect(x*64+3+(y%2)*32-32,y*64+3,58,58,14);q.fill();if(x==7&&y%2){q.beginPath();q.roundRect(483,y*64+3,58,58,14);q.fill()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(7,14);t.anisotropy=8;
 const pl=add(g,new T.PlaneGeometry(22,44),new T.MeshStandardMaterial({map:t,roughness:.9}),0,0,14);pl.rotation.x=-Math.PI/2;
 const col=['#f2b6a0','#f7d774','#9fd3c7','#f5efe0','#e58f6b','#a9c5ea','#f3c6d8'];
 for(let i=0;i<7;i++){house(g,-10.5,4+i*5.2,Math.PI/2,col[i%7],4.4,3+R()*1.4);house(g,10.5,4+i*5.2,-Math.PI/2,col[(i+3)%7],4.4,3+R()*1.4)}
 for(let i=0;i<9;i++){const x=(i-4)*4.6;if(Math.abs(x)>5)house(g,x,-6-R()*9,0,col[(i*2)%7],4,3+R()*1.5);}
 for(let i=0;i<16;i++){const a=-2.9+i*.36;if(R()<2){const m=add(g,new T.ConeGeometry(16+R()*10,14+R()*16,6),i%2?'#6f9f78':'#7fae86',Math.sin(a)*85,5,Math.cos(a)*85);m.castShadow=false;const k=add(g,new T.ConeGeometry(5,6,6),'#fff',m.position.x,5+m.geometry.parameters.height/2-2.9,m.position.z);k.castShadow=false}}
 for(let i=0;i<8;i++)tree(g,(i%2?1:-1)*7.2,5+i*4.4,.8+R()*.4);
 const ch=noChurch?null:church(g);
 for(let i=0;i<9;i++){const k=grp(g,(R()-.5)*110,24+R()*14,-60+R()*20);for(let j=0;j<4;j++){const m=sph(k,2.4+R()*2,M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.35,fog:false}),j*2.8-4,R()*1.4,0);m.castShadow=false}}
 return{g,ch}}
export function room(s,{wall='#f0d3a0',wains='#b8573a',floor='#b98558',w=7,d=6,h=3.4}={}){const g=grp(s);box(g,w,.2,d,floor,0,-.1,0,.01);for(let i=1;i<9;i++)box(g,w,.012,.03,'#8a5f3c',0,.003,-d/2+i*d/9,.004);box(g,w,h,.2,wall,0,h/2,-d/2,.01);box(g,.2,h,d,wall,-w/2,h/2,0,.01);box(g,.2,h,d,wall,w/2,h/2,0,.01);box(g,w,.9,.24,wains,0,.45,-d/2,.01);box(g,.24,.9,d,wains,-w/2,.45,0,.01);box(g,.24,.9,d,wains,w/2,.45,0,.01);box(g,w,.07,.3,'#fff3d6',0,.92,-d/2);const ce=box(g,w,.1,d,'#fff3e0',0,h+.05,0,.01);ce.castShadow=false;box(g,.3,.07,d,'#fff3d6',-w/2,.92,0);box(g,.3,.07,d,'#fff3d6',w/2,.92,0);return g}
export function win(g,x,y,z,night){box(g,1.3,1.4,.1,'#fff3d6',x,y,z);const m=box(g,1.1,1.2,.12,new T.MeshStandardMaterial({color:night?'#1d2c5a':'#a8dcff',emissive:night?'#16234c':'#a8dcff',emissiveIntensity:.6}),x,y,z);box(g,.06,1.2,.14,'#fff3d6',x,y,z);box(g,1.1,.06,.14,'#fff3d6',x,y,z);if(night)sph(g,.13,M('#fff6cf',{emissive:'#fff6cf'}),x+.27,y+.3,z+.02)}
