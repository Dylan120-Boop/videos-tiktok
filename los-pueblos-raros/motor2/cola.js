// ---- subtitulos ----
const words=window.WORDS,HI=typeof COLORES=='undefined'?{}:COLORES;
const N=t=>t.normalize('NFD').replace(/[^a-zA-Z]/g,'').toLowerCase();const G=[];let q=[];
words.forEach((w,i)=>{q.push(w);const len=q.map(x=>x[0]).join(' ').length,nx=words[i+1];if(/[.,:?]$/.test(w[0])||!nx||q.length>=2||N(w[0]).length>4||len+(nx?.[0].length||0)>11){G.push(q);q=[]}});
G.forEach((g,i)=>{g.s=g[0][1];g.e=Math.min(G[i+1]?G[i+1][0][1]:DUR,g.at(-1)[2]+.45)});
S.forEach((s,i)=>s.b=S[i+1]?S[i+1].a:DUR);
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=.74;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);const x=cv.getContext('2d');let cur=-1,live;
const vg=x.createRadialGradient(W/2,H*.46,H*.25,W/2,H*.46,H*.66);vg.addColorStop(0,'rgba(4,3,14,0)');vg.addColorStop(1,'rgba(30,6,60,.55)');
const txt=(ws,y,k,size=94)=>{x.save();x.translate(W/2,y);x.scale(k,k);x.font=`800 ${size}px Baloo`;x.lineJoin='round';x.textBaseline='middle';const sp=24,wd=ws.map(w=>x.measureText(w[0]).width);let X=-(wd.reduce((a,b)=>a+b)+sp*(ws.length-1))/2;const m=Math.min(1,960/(-2*X));x.scale(m,m);ws.forEach((w,i)=>{x.lineWidth=28;x.strokeStyle='#1a0a26';x.strokeText(w[0],X,0);x.fillStyle=w[1];x.fillText(w[0],X,0);X+=wd[i]+sp});x.restore()};
const cap=t=>{const g=G.find(g=>t>=g.s-.02&&t<g.e);if(g)txt(g.map(w=>[w[0].replace(/(\.\.\.|[.,:])$/,'').replace(/\?,$/,'?'),HI[N(w[0])]||(N(w[0]).length>4?'#ffe94a':'#fff')]),1390,.6+.4*pop(t,g.s-.05,.2),124)};
const limpia=s=>{s.traverse(o=>{o.geometry?.dispose?.();for(const m of [].concat(o.material||[])){for(const k of ['map','emissiveMap'])if(m[k]&&m[k]!==glowT)m[k].dispose();m.dispose()}if(o.isLight)o.dispose?.()});s.background?.dispose?.();r.renderLists.dispose()};
// segundo encuadre dentro de las tomas largas: acerca la cámara justo al empezar una palabra
S.forEach(s=>{const d=s.b-s.a;if(d<2.1||s.solo)return;const w=words.find(w=>w[1]>s.a+d*.48&&w[1]<s.b-.6);if(w)s.g=w[1]-.03});
const motas=(()=>{const R=rng(31),a=[...Array(26)].map(()=>[R(),R(),R(),R()]);return t=>{x.save();x.globalCompositeOperation='screen';a.forEach(([p,q,s,v])=>{const X=((p+t*(.012+.02*v)+.02*Math.sin(t*.8+q*9))%1)*W,Y=((q-t*(.015+.03*s)+9)%1)*H,z=2.5+s*5,al=(.25+.35*s)*(.55+.45*Math.sin(t*2+p*20));x.fillStyle='rgba(255,214,150,'+al+')';x.beginPath();x.arc(X,Y,z,0,7);x.fill();x.fillStyle='rgba(255,190,120,'+al*.22+')';x.beginPath();x.arc(X,Y,z*3,0,7);x.fill()});x.restore()}})();
const golpe=(t,s)=>{if(s.g&&t>=s.g){cam.fov*=.8-.02*Math.min(1,t-s.g);cam.updateProjectionMatrix()}};
// resplandor: solo lo más claro, desenfocado y sumado
const b1=document.createElement('canvas');b1.width=W/6;b1.height=H/6;const g1=b1.getContext('2d');const b2=document.createElement('canvas');b2.width=W/6;b2.height=H/6;const g2=b2.getContext('2d');
const brillo=()=>{g1.filter='brightness(.72) contrast(4) saturate(1.3)';g1.drawImage(cv,0,0,b1.width,b1.height);g2.filter='blur(5px)';g2.globalCompositeOperation='copy';g2.drawImage(b1,0,0);x.save();x.globalCompositeOperation='screen';x.globalAlpha=.42;x.imageSmoothingQuality='high';x.drawImage(b2,0,0,W,H);g2.filter='blur(14px)';g2.drawImage(b1,0,0);x.globalAlpha=.3;x.drawImage(b2,0,0,W,H);x.restore();x.save();x.globalCompositeOperation='soft-light';x.globalAlpha=.32;const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#7a3cff');q.addColorStop(.55,'#ff9a5a');q.addColorStop(1,'#5a1a8a');x.fillStyle=q;x.fillRect(0,0,W,H);x.restore()};
window.SHOTS=S.map(s=>[s.a,s.b]);
window.frame=t=>{let i=S.findIndex(s=>t>=s.a&&t<s.b);if(i<0)i=S.length-1;if(i!==cur){if(live)limpia(live[0]);VIVOS.length=0;live=S[i].build();cur=i}if(r.getContext().isContextLost())throw new Error('CONTEXTO PERDIDO');live[1](t-S[i].a);VIVOS.forEach(p=>p.pinta());golpe(t,S[i]);r.render(live[0],cam);if(r.getContext().isContextLost())throw new Error('CONTEXTO PERDIDO');x.drawImage(r.domElement,0,0);brillo();x.fillStyle=vg;x.fillRect(0,0,W,H);motas(t);cap(t);if(typeof extra=='function')extra(t);return cv.toDataURL('image/jpeg',.93).slice(23)};
