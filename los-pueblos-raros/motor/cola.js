// ---- subtitulos ----
const words=window.WORDS,HI=typeof COLORES=='undefined'?{}:COLORES;
const N=t=>t.normalize('NFD').replace(/[^a-zA-Z]/g,'').toLowerCase();const G=[];let q=[];
words.forEach((w,i)=>{q.push(w);const len=q.map(x=>x[0]).join(' ').length,nx=words[i+1];if(/[.,:?]$/.test(w[0])||!nx||q.length>=3&&N(w[0]).length>2||len+(nx?.[0].length||0)>18){G.push(q);q=[]}});
G.forEach((g,i)=>{g.s=g[0][1];g.e=Math.min(G[i+1]?G[i+1][0][1]:DUR,g.at(-1)[2]+.45)});
S.forEach((s,i)=>s.b=S[i+1]?S[i+1].a:DUR);
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.25;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);const x=cv.getContext('2d');let cur=-1,live;
const vg=x.createRadialGradient(W/2,H*.46,H*.25,W/2,H*.46,H*.66);vg.addColorStop(0,'rgba(4,3,14,0)');vg.addColorStop(1,'rgba(4,3,14,.62)');
const txt=(ws,y,k,size=94)=>{x.save();x.translate(W/2,y);x.scale(k,k);x.font=`800 ${size}px Baloo`;x.lineJoin='round';x.textBaseline='middle';const sp=24,wd=ws.map(w=>x.measureText(w[0]).width);let X=-(wd.reduce((a,b)=>a+b)+sp*(ws.length-1))/2;const m=Math.min(1,960/(-2*X));x.scale(m,m);ws.forEach((w,i)=>{x.lineWidth=22;x.strokeStyle='#0d0814';x.strokeText(w[0],X,0);x.fillStyle=w[1];x.fillText(w[0],X,0);X+=wd[i]+sp});x.restore()};
const cap=t=>{const g=G.find(g=>t>=g.s-.02&&t<g.e);if(g)txt(g.map(w=>[w[0].replace(/(\.\.\.|[.,:])$/,'').replace(/\?,$/,'?'),HI[N(w[0])]||'#fff']),1400,.82+.18*pop(t,g.s-.05,.16))};
const limpia=s=>{s.traverse(o=>{o.geometry?.dispose?.();for(const m of [].concat(o.material||[])){for(const k of ['map','emissiveMap'])if(m[k]&&m[k]!==glowT)m[k].dispose();m.dispose()}if(o.isLight)o.dispose?.()});s.background?.dispose?.();r.renderLists.dispose()};
window.SHOTS=S.map(s=>[s.a,s.b]);
window.frame=t=>{let i=S.findIndex(s=>t>=s.a&&t<s.b);if(i<0)i=S.length-1;if(i!==cur){if(live)limpia(live[0]);live=S[i].build();cur=i}if(r.getContext().isContextLost())throw new Error('CONTEXTO PERDIDO');live[1](t-S[i].a);r.render(live[0],cam);if(r.getContext().isContextLost())throw new Error('CONTEXTO PERDIDO');x.drawImage(r.domElement,0,0);x.fillStyle=vg;x.fillRect(0,0,W,H);cap(t);if(typeof extra=='function')extra(t);return cv.toDataURL('image/jpeg',.93).slice(23)};
