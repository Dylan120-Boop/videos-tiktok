// usa plaza
// foto del grupo de TikTok: TK=1 bash motor/build.sh elenco
const COLORES={};
const Q=(s,q,x,z,leg,o={})=>{const p=P(s,{...q,x,z,leg,...o});p.idle(1,x);return p};
sh(0,()=>{const q=pueb({tx:-3});const s=q.s,F=FIJOS;const d=Q(s,DANTE,0,1.5,.3),v=Q(s,F.vale,-.98,.95,.3),r=Q(s,F.rulo,.98,.95,.27);const at=[[F.papa,-1.55,-.5,.56],[F.mama,-.55,-.7,.44],[F.abuela,.5,-.7,.4],[F.lucia,1.5,-.5,.42]].map(([c,x,z,l])=>Q(s,c,x,z,l));const f=[[F.profe,-2.0,-2.3,.5],[F.panadero,-1.0,-2.5,.5],[F.chucho,.95,-2.5,.5],[F.vecino,2.0,-2.3,.5]].map(([c,x,z,l])=>Q(s,c,x,z,l));d.arm(1,-2.6,.35);d.face('grin');[v,r].forEach(p=>p.face('grin'));v.arm(0,-2.2,.4);return[s,t=>{mv([0,1.9,8.2],[0,1.9,8.2],[0,1.35,0],[0,1.35,0],0,40)}]},1);
sh(1,()=>{const q=pueb({tx:-3});const d=Q(q.s,DANTE,0,.4,.42);d.face('grin');d.arm(1,-2.6,.35);return[q.s,t=>mv([.5,1.35,4.6],[.5,1.35,4.6],[0,1.05,.4],[0,1.05,.4],0,38)]},1);
// foto de perfil: se recorta el cuadrado del centro
sh(2,()=>{const s=dia({a:'#ffc21f',b:'#ffd95a',r:6});s.background=new T.Color('#ffc21f');s.fog=null;const d=Q(s,DANTE,0,0,.42,{ry:-.14});d.face('grin');d.brow(-.12);d.idle(1);return[s,t=>mv([0,1.42,4.2],[0,1.42,4.2],[0,1.3,0],[0,1.3,0],0,37)]},1);
