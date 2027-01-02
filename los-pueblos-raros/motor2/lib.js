import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

// ===== personajes, versión 2: cara dibujada, pelo por mechones, ropa con detalle =====
export const VIVOS=[];
// mechón: tubo que sigue una curva y termina en punta
export const loft=(pts,r,fl=.62,ce=[0,.3,-.02])=>{const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n=12,m=12,v=[],ix=[],co=[];const C0=new T.Vector3(...ce);for(let i=0;i<=n;i++){const u=i/n,c=cu.getPoint(u),t=cu.getTangent(u),o=c.clone().sub(C0);o.addScaledVector(t,-o.dot(t)).normalize();const s=new T.Vector3().crossVectors(t,o).normalize();const w=r*(u<.55?.72+.5*u:(1-((u-.55)/.45)**1.7)*1.0+.02);for(let j=0;j<m;j++){const a=j/m*6.2832;const q=c.clone().addScaledVector(s,Math.cos(a)*w).addScaledVector(o,Math.sin(a)*w*fl);v.push(q.x,q.y,q.z);const k=.72+.28*Math.max(0,Math.sin(a))+(u>.5?.1:0);co.push(k,k,k)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;ix.push(a,b,a+m,b,b+m,a+m)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(ix);g.computeVertexNormals();return g};
const borde=(a,x=.335,z=.295)=>1/((Math.abs(Math.sin(a)/x)**4+Math.abs(Math.cos(a)/z)**4)**.25);
const pelo=(head,c,st,sombrero)=>{const R=rng(5+c.charCodeAt(2)+c.charCodeAt(4)),G=[];const n=24;const lar=st=='long'?-.34:st=='braids'?.12:.2;
 for(let i=0;i<n;i++){const a=i/n*6.2832+.13,co=Math.cos(a),r=borde(a);const fr=co>.62;const ye=fr?.455+R()*.045:co>-.2?lar+.06+R()*.05:(st=='long'?-.4:.03)+R()*.06;const sx=Math.sin(a),k=fr?1.03:1.05,sw=(R()-.5)*.09;G.push(loft([[sx*.03,.665,co*.03-.03],[sx*r*.6,.68+(R()*.02),co*r*.6-.01],[sx*r*.97,.6,co*r*.97],[sx*r*k+sw*co*.5,(ye+.58)/2,co*r*k],[sx*r*(k-.01)+sw*co,ye,co*r*(k-.01)]],fr?.082:.092))}
 if(st=='spiky'&&!sombrero)for(let i=0;i<13;i++){const a=i/13*6.28*1.62,q=.06+.2*Math.sqrt(i/13);const x=Math.sin(a)*q,z=Math.cos(a)*q*.85;G.push(loft([[x*.6,.6,z*.6],[x*1.1,.72,z*1.1],[x*1.5+.02,.8+R()*.05,z*1.5-.03]],.085,.8))}
 const g=mergeGeometries(G);const m=add(head,g,new T.MeshStandardMaterial({color:c,vertexColors:true,roughness:.42,side:T.DoubleSide}));box(head,.6,.18,.52,c,0,.56,-.01,.08);box(head,.62,.4,.2,c,0,.36,-.18,.08);return m};
const FW=768,FH=696,PU=FW/.56;
const cara=(o,st)=>{const c=document.createElement('canvas');c.width=FW;c.height=FH;const q=c.getContext('2d');const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;let ult='';
 const mz=(h,k)=>{const z=new T.Color(h);z.offsetHSL(0,0,k);return '#'+z.getHexString()};const iris=o.iris||'#7a4a1c',cej=o.brow||o.hair||'#2a1a12';
 const X=x=>FW/2+x*PU,Y=y=>FH/2-(y-.27)*PU;
 const pinta=()=>{const e=st,K=[e.m,e.mk.toFixed(2),e.lx.toFixed(2),e.ly.toFixed(2),e.ls.toFixed(2),(e.op+9*(e.o1??1)).toFixed(2),e.ek.toFixed(2),e.ba.toFixed(2),e.by.toFixed(3),e.sudor,e.lagrima,(e.lagrima||e.sudor)?e.t.toFixed(2):0].join();if(K===ult)return;ult=K;q.clearRect(0,0,FW,FH);q.lineCap=q.lineJoin='round';
  // rubor
  if(o.rubor!==0)[-1,1].forEach(d=>{const g=q.createRadialGradient(X(d*.2),Y(.16),4,X(d*.2),Y(.16),70);g.addColorStop(0,'rgba(240,80,80,'+(o.fem||o.nino?.42:.22)+')');g.addColorStop(1,'rgba(240,80,80,0)');q.fillStyle=g;q.fillRect(X(d*.2)-80,Y(.16)-80,160,160)});
  [-1,1].forEach(d=>{const cx=X(d*.128),cy=Y(.262),ab=Math.max(0,Math.min(1.35,e.ek)),big=1+.35*Math.max(0,ab-1),w=88*big,h=112*big;const op=Math.min(1,ab)*e.op*(d<0?(e.o1??1):1);
   if(op<.16){q.strokeStyle='#2a1512';q.lineWidth=13;q.beginPath();q.moveTo(cx-w*.85,cy+12);q.quadraticCurveTo(cx,cy+46,cx+w*.85,cy+12);q.stroke();if(o.fem)[0,1].forEach(i=>{q.lineWidth=8;q.beginPath();q.moveTo(cx+d*w*(.85-i*.3),cy+14+i*12);q.lineTo(cx+d*w*(1.12-i*.3),cy+30+i*14);q.stroke()})}
   else{const ojo=()=>{q.beginPath();q.moveTo(cx-w,cy-h*.25);q.bezierCurveTo(cx-w*.95,cy-h*1.05,cx+w*.95,cy-h*1.05,cx+w,cy-h*.25);q.bezierCurveTo(cx+w*1.05,cy+h*.65,cx+w*.55,cy+h,cx,cy+h);q.bezierCurveTo(cx-w*.55,cy+h,cx-w*1.05,cy+h*.65,cx-w,cy-h*.25);q.closePath()};
    const ty=cy-h*.82+(1-op)*h*1.7;const inc=d*e.ba*34;
    q.save();q.beginPath();q.moveTo(cx-w*1.3,ty+(d>0?-1:1)*-inc*d*d);q.lineTo(cx+w*1.3,ty);q.lineTo(cx+w*1.3,cy+h*1.3);q.lineTo(cx-w*1.3,cy+h*1.3);q.closePath();q.clip();ojo();q.save();q.clip();
    q.fillStyle='#ffffff';q.fillRect(cx-w*1.2,cy-h*1.2,w*2.4,h*2.4);const sm=q.createLinearGradient(0,ty,0,ty+h*.6);sm.addColorStop(0,'rgba(90,80,150,.5)');sm.addColorStop(1,'rgba(90,80,150,0)');
    const px=cx+e.lx*40-d*6,py=cy+6-e.ly*40,s=e.ls,rx=55*s,ry=66*s;const g=q.createLinearGradient(0,py-ry,0,py+ry);g.addColorStop(0,mz(iris,-.12));g.addColorStop(.5,iris);g.addColorStop(1,mz(iris,.28));q.fillStyle=g;q.beginPath();q.ellipse(px,py,rx,ry,0,0,7);q.fill();q.lineWidth=7;q.strokeStyle=mz(iris,-.2);q.stroke();
    q.fillStyle='#0f0a12';q.beginPath();q.ellipse(px,py-2,rx*.5,ry*.52,0,0,7);q.fill();q.fillStyle='rgba(255,255,255,.28)';q.beginPath();q.ellipse(px,py+ry*.58,rx*.55,ry*.24,0,0,7);q.fill();
    q.fillStyle='#fff';q.beginPath();q.ellipse(px-rx*.36,py-ry*.4,rx*.3,ry*.29,0,0,7);q.fill();q.beginPath();q.ellipse(px+rx*.38,py+ry*.36,rx*.13,ry*.13,0,0,7);q.fill();q.fillStyle=sm;q.fillRect(cx-w*1.2,cy-h*1.2,w*2.4,h*2.4);q.restore();ojo();q.lineWidth=7;q.strokeStyle='rgba(60,28,24,.85)';q.stroke();q.restore();
    q.save();ojo();q.clip();q.lineWidth=26;q.strokeStyle='#1c0f12';q.beginPath();if(op>.93){q.moveTo(cx-w,cy-h*.25);q.bezierCurveTo(cx-w*.95,cy-h*1.05,cx+w*.95,cy-h*1.05,cx+w,cy-h*.25)}else{q.moveTo(cx-w*1.2,ty);q.lineTo(cx+w*1.2,ty)}q.stroke();q.restore();
    if(o.fem)[0,1,2].forEach(i=>{q.lineWidth=11-i*2;q.strokeStyle='#1c0f12';const bx=cx+d*w*(1-.2*i),by=(op>.93?cy-h*(.3+.19*i):Math.max(ty,cy-h*.3-i*6));q.beginPath();q.moveTo(bx,by);q.quadraticCurveTo(bx+d*18,by-6,bx+d*(30-i*4),by-20-i*8);q.stroke()})}
   // ceja
   const by=Y(.408+e.by*1.2+.02*Math.max(0,ab-1)),xi=X(d*.055),xo=X(d*.2),k=e.ba*95;q.fillStyle=mz(cej,.02);q.beginPath();const gi=o.fem?15:23;q.moveTo(xi,by-k*.62-gi);q.quadraticCurveTo((xi+xo)/2,by-gi-26,xo,by+k*.38-2);q.quadraticCurveTo((xi+xo)/2,by+gi-16,xi,by-k*.62+gi);q.quadraticCurveTo(xi-d*14,by-k*.62,xi,by-k*.62-gi);q.fill();
   if(e.lagrima){const u=(e.t*.6+(d>0?.4:0))%1;q.fillStyle='rgba(150,215,255,.92)';const lx=cx+d*20,ly=cy+h+10+u*150;q.beginPath();q.moveTo(lx,ly-26);q.bezierCurveTo(lx+20,ly,lx+14,ly+20,lx,ly+20);q.bezierCurveTo(lx-14,ly+20,lx-20,ly,lx,ly-26);q.fill();q.lineWidth=14;q.strokeStyle='rgba(190,230,255,.55)';q.beginPath();q.moveTo(lx,cy+h-4);q.lineTo(lx,ly-20);q.stroke()}});
  // boca
  const mx=X(0),my=Y(.075),li='#3a1512';q.strokeStyle=li;q.lineWidth=13;const m=e.m;
  const abierta=(w,h,di=1,cu=1)=>{const B=new Path2D();if(cu>0){B.moveTo(mx-w,my-h*.35);B.quadraticCurveTo(mx,my-h*.12,mx+w,my-h*.35);B.bezierCurveTo(mx+w*.95,my+h,mx-w*.95,my+h,mx-w,my-h*.35)}else B.ellipse(mx,my,w,h,0,0,7);B.closePath();q.save();q.fillStyle='#5a1220';q.fill(B);q.save();q.clip(B);q.fillStyle='#ee6a78';q.beginPath();q.ellipse(mx,my+h*.85,w*.62,h*.55,0,0,7);q.fill();if(di){q.fillStyle='#fff';q.fillRect(mx-w,my-h*1.1,w*2,h*.75+(cu>0?h*.28:0))}q.restore();q.stroke(B);q.restore()};
  if(m=='smile'){q.beginPath();q.moveTo(mx-72,my-14);q.quadraticCurveTo(mx,my+50,mx+72,my-14);q.stroke();q.lineWidth=9;[-1,1].forEach(d=>{q.beginPath();q.arc(mx+d*76,my-14,9,d>0?-1.2:1.9,d>0?1.6:4.6);q.stroke()})}
  else if(m=='sad'){q.beginPath();q.moveTo(mx-62,my+26);q.quadraticCurveTo(mx,my-36,mx+62,my+26);q.stroke()}
  else if(m=='flat'){q.beginPath();q.moveTo(mx-46,my+3);q.quadraticCurveTo(mx+6,my-7,mx+46,my+3);q.stroke()}
  else if(m=='o')abierta(36,46,0,0);
  else if(m=='open')abierta(66+10*e.mk,22+58*e.mk,1,1);
  else if(m=='grin'){const w=108,h=40;const B=new Path2D();B.moveTo(mx-w,my-h);B.quadraticCurveTo(mx,my-h*.35,mx+w,my-h);B.quadraticCurveTo(mx+w*.82,my+h*1.15,mx,my+h*1.25);B.quadraticCurveTo(mx-w*.82,my+h*1.15,mx-w,my-h);B.closePath();q.fillStyle='#fff';q.fill(B);q.save();q.clip(B);q.strokeStyle='rgba(90,50,60,.45)';q.lineWidth=6;q.beginPath();q.moveTo(mx-w,my-2);q.quadraticCurveTo(mx,my+18,mx+w,my-2);q.stroke();[-60,-20,20,60].forEach(k=>{q.beginPath();q.moveTo(mx+k,my-h);q.lineTo(mx+k*.92,my+h*1.3);q.stroke()});q.restore();q.strokeStyle=li;q.lineWidth=12;q.stroke(B)}
  if(e.sudor){const u=(e.t*.7)%1,sx=X(.235),sy=Y(.4)+u*60;q.fillStyle='rgba(150,215,255,.95)';q.strokeStyle='rgba(60,120,190,.8)';q.lineWidth=5;q.beginPath();q.moveTo(sx,sy-40);q.bezierCurveTo(sx+30,sy,sx+20,sy+26,sx,sy+26);q.bezierCurveTo(sx-20,sy+26,sx-30,sy,sx,sy-40);q.fill();q.stroke()}
  t.needsUpdate=true};return{t,pinta}};
export function P(parent,o={}){
  if(globalThis.ELENCO)o=globalThis.ELENCO(o);
  const g=grp(parent,o.x,o.y,o.z);g.rotation.y=o.ry||0;g.scale.setScalar(o.s||1);const skin=o.skin||'#e0a47a',up=grp(g),sh=o.shirt||'#e8a33d',sl=o.sleeve||sh,pa=o.pants||'#3b4a6b',zo=o.shoe||'#5a3422';const osc=(h,k)=>{const z=new T.Color(h);z.offsetHSL(0,0,k);return '#'+z.getHexString()};
  const legs=[-1,1].map(d=>{const l=grp(g,d*.152,0,0);const m=grp(l);box(m,.29,1,.3,pa,0,-.5,0,.05);const f=grp(l);box(f,.31,.17,.37,zo,0,.01,.03,.06);box(f,.325,.05,.4,osc(zo,-.12),0,-.05,.035,.02);box(f,.3,.06,.31,osc(pa,.06),0,.12,0,.025);[0,1].forEach(i=>box(f,.15,.018,.02,'#f0e2c4',0,.045+i*.035,.2-i*.03,.006));return{l,m,f}});
  if(o.robe){o._r=F4(g,.31,.4,1,o.robe,0,.5,0,.72)}
  if(o.skirt){o._s=F4(up,.32,.45,.36,o.skirt,0,-.1,0,.72);F4(up,.452,.458,.05,o.trim||'#ffd24a',0,-.27,0,.72)}
  box(up,.62,.6,.34,sh,0,.29,0,.07);
  if(!o.robe&&!o.poncho&&!o.capucha){const cu=osc(sh,.1);[-1,1].forEach(d=>{const c=box(up,.17,.07,.06,cu,d*.085,.56,.155,.02);c.rotation.z=d*-.35});if(!o.liso){[0,1,2].forEach(i=>{const b=cyl(up,.018,.018,.02,'#fff3d6',0,.44-i*.13,.176,12);b.rotation.x=1.57});box(up,.012,.46,.01,osc(sh,-.09),.035,.3,.17,.004);box(up,.13,.13,.02,osc(sh,-.05),-.17,.36,.17,.015)}}
  if(!o.skirt&&!o.robe){box(up,.64,.075,.36,'#3b2417',0,.03,0,.02);box(up,.11,.09,.03,'#e2b24a',0,.03,.185,.015);box(up,.055,.04,.035,'#3b2417',0,.03,.188,.006)}
  const arms=[-1,1].map(d=>{const a=grp(up,d*.45,.46,0);box(a,.27,.46,.3,sl,0,-.1,0,.07);box(a,.285,.07,.315,osc(sl,.09),0,-.31,0,.025);box(a,.22,.17,.23,skin,0,-.42,-.01,.05);[-1.5,-.5,.5,1.5].forEach(i=>box(a,.06,.12,.1,skin,0+i*.057,-.45,.09,.028));const th=box(a,.065,.13,.075,skin,d*-.12,-.41,.07,.028);th.rotation.z=d*-.3;return a});
  const head=grp(up,0,.6,0);box(up,.2,.1,.2,skin,0,.6,0,.03);box(head,.62,.56,.54,skin,0,.28,0,.1);[-1,1].forEach(d=>box(head,.06,.12,.1,skin,d*.325,.25,.0,.028));
  const st={m:o.face||'smile',mk:1,lx:0,ly:0,ls:1,op:1,ek:1,ba:0,by:0,t:0,sudor:0,lagrima:0};const ca=cara({...o,nino:(o.leg||.42)<.35},st);const fp=add(head,new T.PlaneGeometry(.56,.56*FH/FW),new T.MeshStandardMaterial({map:ca.t,transparent:true,roughness:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),0,.27,.2735);fp.castShadow=false;fp.renderOrder=2;ca.pinta();
  const hc=o.hair||'#3a2015',som=o.bowler||o.straw||o.saturno||o.chullo||o.casco;
  if(o.style==='bald')[-1,1].forEach(d=>box(head,.1,.22,.36,hc,d*.3,.33,-.06,.04));else if(!o.chullo)o._pelo=pelo(head,hc,o.style||'x',som);
  if(o.style==='bun'){const b=sph(head,.18,hc,0,.79,-.1);b.scale.y=.85;add(head,new T.TorusGeometry(.13,.025,8,20),'#e8437a',0,.69,-.1).rotation.x=1.57}
  if(o.fem)[-1,1].forEach(d=>sph(head,.035,'#ffd24a',d*.345,.16,.03));
  if(o.style==='long'){box(head,.16,.05,.05,'#ff5d8f',.24,.58,.27,.02);sph(head,.05,'#ffd24a',.24,.58,.31)}
  if(o.style==='braids')[-1,1].forEach(d=>{for(let i=0;i<6;i++){const b=sph(head,.082-.004*i,hc,d*.37,.14-i*.095,.03);b.scale.set(1,.8,.9)}const l=sph(head,.05,'#e8437a',d*.37,-.43,.03);[-1,1].forEach(k=>{const c=add(head,new T.ConeGeometry(.05,.1,8),'#e8437a',d*.37+k*.06,-.43,.04);c.rotation.z=k*1.57})});
    if(o.bowler){cyl(head,.4,.4,.035,'#4a2c1c',0,.63,0);const b=sph(head,.27,'#4a2c1c',0,.66,0);b.scale.y=.95;cyl(head,.275,.275,.05,'#2a1710',0,.68,0)}
  if(o.straw){cyl(head,.52,.55,.04,'#e6c67a',0,.6,0);cyl(head,.24,.3,.24,'#e6c67a',0,.72,0);cyl(head,.297,.303,.06,'#b2452c',0,.65,0)}
  if(o.saturno){cyl(head,.58,.58,.045,'#1b1a22',0,.6,0,40);const b=sph(head,.32,'#1b1a22',0,.62,0);b.scale.y=.75;cyl(head,.325,.325,.05,'#7a1f3a',0,.65,0)}
  if(o.chullo){const hh=grp(head,0,.065,0);const b=add(hh,new T.SphereGeometry(.39,28,16,0,7,0,1.6),'#d8352f',0,.4,-.01);b.scale.set(1,1.1,.92);
    cyl(hh,.392,.392,.06,'#ffd24a',0,.44,-.01).scale.z=.93;cyl(hh,.36,.375,.05,'#1fa39a',0,.56,-.01).scale.z=.93;cyl(hh,.327,.345,.04,'#fff3d6',0,.66,-.01).scale.z=.93;
    [-1,1].forEach(d=>{box(hh,.07,.3,.26,'#d8352f',d*.37,.26,-.02,.03);box(hh,.075,.05,.27,'#ffd24a',d*.37,.2,-.02,.02);cyl(hh,.015,.015,.2,'#ffd24a',d*.37,.03,-.02);sph(hh,.045,'#1fa39a',d*.37,-.08,-.02)});sph(hh,.09,'#ffd24a',0,.86,-.01)}
  if(o.bufanda){const b=o.bufanda,b2=osc(b,-.07);F4(up,.3,.33,.13,b,0,.585,0,.72);F4(up,.315,.335,.05,b2,0,.55,0,.72);const c=grp(up,.13,.53,.2);o._cola=c;box(c,.14,.34,.05,b,0,-.17,0,.02);[0,1].forEach(i=>box(c,.145,.035,.055,'#fff3d6',0,-.2-i*.07,0,.01));box(c,.15,.13,.09,b2,0,0,0,.03)}
  if(o.poncho){F4(up,.325,.36,.5,o.poncho,0,.33,0,.62);[['#ffd24a',.13],['#d8352f',.2],['#fff3d6',.27]].forEach(([q,y])=>{const r=.36-(y-.08)/.5*.035+.006;F4(up,r,r+.003,.045,q,0,y,0,.62)})}
  if(o.glasses)[-1,1].forEach(d=>{add(head,new T.TorusGeometry(.108,.012,8,28),'#c9a24a',d*.13,.262,.3)}),box(head,.06,.015,.015,'#c9a24a',0,.275,.305,.005);
  if(o.collar){box(up,.2,.07,.03,'#ffffff',0,.54,.165,.01);box(up,.05,.2,.02,'#d9b65a',0,.27,.18,.01);box(up,.13,.05,.02,'#d9b65a',0,.31,.18,.01)}
  if(o.veil){const v=add(head,new T.CylinderGeometry(.38,.62,1.15,24,1,true,Math.PI*.55,Math.PI*.9),new T.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.75,side:2}),0,.1,0);for(let i=0;i<7;i++)sph(head,.06,i%2?'#ff9db8':'#fff',Math.cos(i/6*Math.PI)*.32,.62+Math.sin(i/6*Math.PI)*.08,.14)}
  if(o.bow){[-1,1].forEach(d=>{const c=add(up,new T.ConeGeometry(.06,.1,8),'#c22',d*.06,.53,.19);c.rotation.z=d*Math.PI/2})}

  if(o.stache){const G=[-1,1].map(d=>loft([[0,.165,.29],[d*.06,.175,.325],[d*.13,.15,.32],[d*.2,.175,.29]],.042,.8));const m=add(head,mergeGeometries(G),new T.MeshStandardMaterial({color:hc,vertexColors:true,roughness:.5,side:T.DoubleSide}));}
  if(o.barba){const G=[];for(let i=0;i<15;i++){const u=i/14*2-1;G.push(loft([[u*.325,.2-.2*Math.sqrt(1-u*u*.98),.17+.1*(1-u**4)],[u*.335,.06-.1*(1-u*u),.2+.12*(1-u**4)],[u*.27,-.1-.08*(1-u*u),.18+.11*(1-u*u)]],.062,.7))}add(head,mergeGeometries(G),new T.MeshStandardMaterial({color:hc,vertexColors:true,roughness:.5,side:T.DoubleSide}))}
  const me={g,up,head,arms,legs,st,o:{...o,sl,pa},pelo:o._pelo,cola:o._cola,falda:o._s,leg:.42,ek:1,look(x,y=0,s=1){st.lx=x;st.ly=y;st.ls=s},wide(k){me.ek=k},face(n){st.m=n;st.mk=1},
    setLeg(L){me.leg=L;up.position.y=L;legs.forEach(({l,m,f})=>{l.position.y=L;m.scale.y=L;f.position.y=-L+.08});if(o._r){o._r.scale.y=L+.1;o._r.position.y=(L+.1)/2+.03}},
    walk(t,sp=9,a=.6){const k=Math.sin(t*sp);legs[0].l.rotation.x=k*a;legs[1].l.rotation.x=-k*a;arms[0].rotation.x=-k*a;arms[1].rotation.x=k*a;up.position.y=me.leg+Math.abs(Math.cos(t*sp))*.05;up.rotation.z=.04*k;head.rotation.z=-.05*k},
    idle(t,ph=0){st.t=t;const b=Math.sin(t*3+ph);up.scale.set(1-b*.006,1+b*.014,1-b*.006);head.rotation.z=Math.sin(t*1.7+ph)*.045;head.position.y=.6+Math.sin(t*3+ph-.5)*.006;const u=(t+ph*1.3+1.3)%2.7;st.op=u<.13?Math.abs(u-.065)/.065:1;st.ek=me.ek},
    arm(i,x,z=0){arms[i].rotation.set(x,0,(i?1:-1)*z)},
    brow(a,y=0){st.ba=a;st.by=y},
    talk(t,on,rest='smile'){me.hab=on?1:0;if(!on){me.face(rest);return}const k=.5+.5*Math.sin(t*23)*Math.sin(t*9.3+1);st.m=k<.12?'flat':k>.4&&k<.5?'o':'open';st.mk=k;head.position.y+=.01*Math.sin(t*12)},
    pinta(){if(me.ek!==st.ek)st.ek=me.ek;ca.pinta()}};
  VIVOS.push(me);globalThis.VISTE?.(me,o);me.setLeg(o.leg||.42);me.arm(0,0,.05);me.arm(1,0,.05);return me}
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
export function sky(s,a='#3fa0e8',b='#cdeeff',nube){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,540,960);const R=rng(77+a.charCodeAt(1)),nu=nube||b;for(let i=0;i<9;i++){const x=R()*540,y=60+R()*520,w=90+R()*150,oscu=i%3==0;for(let k=0;k<16;k++){const X=x+(R()-.5)*w*2.2,Y=y+(R()-.5)*w*.45+(X-x)*-.18,r=w*(.22+R()*.38);const h=g.createRadialGradient(X,Y,0,X,Y,r);const z=new T.Color(oscu?a:nu);z.offsetHSL(0,.05,oscu?-.05:.05);const H=z.getHexString();const rgb=[0,2,4].map(j=>parseInt(H.slice(j,j+2),16)).join();h.addColorStop(0,'rgba('+rgb+',.34)');h.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=h;g.fillRect(X-r,Y-r,r*2,r*2)}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;s.background=t;s.fog=new T.Fog(b,45,130)}
export function light(s,{sun='#fff1d6',i=3,amb=1.5,pos=[8,14,10],sky:sk='#cdb8ff',gr='#a8688a',r=14,at=[0,0,0],co:cc='#c77dff',ci=.9}={}){const l=new T.DirectionalLight(sun,i);l.position.set(at[0]+pos[0],at[1]+pos[1],at[2]+pos[2]);l.target.position.set(...at);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:70});l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=4;const co=new T.DirectionalLight(cc,ci);co.position.set(at[0]-7,at[1]+6,at[2]-10);co.target.position.set(...at);s.add(co,co.target);s.add(l,l.target,new T.HemisphereLight(sk,gr,amb));return l}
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
