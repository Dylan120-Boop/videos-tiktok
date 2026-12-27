// La Visita bailando: 16 s, 120 bpm (un golpe cada 0,5 s). La música entra en t=2 y se corta en t=14.
const BT=.5,B=t=>t/BT,osc=t=>Math.sin(B(t)*Math.PI),hop=t=>Math.abs(Math.sin(B(t)*Math.PI)),golpe=t=>Math.exp(-((t%BT)/BT)*4);
const disco=(s,x,z)=>{const L=[['#ff3fa0',-3.2],['#37c8ff',3.2]].map(([c,d])=>pt(s,c,26,13,x+d,3.4,z+2.4));return t=>L.forEach((l,i)=>l.intensity=9+34*golpe(t)*((Math.floor(B(t))+i)%2?1:.35))};
const pasos={
 lado(v,t){const o=osc(t);v.g.position.x=v.x0+o*.32;v.g.position.y=hop(t)*.14;v.g.rotation.z=-o*.13;v.up.rotation.z=o*.24;v.head.rotation.z=-o*.3;v.arms.forEach((q,i)=>{q.a.rotation.z=(i?1:-1)*(.45+.35*o*(i?1:-1));q.a.rotation.x=-.75-.5*o*(i?1:-1);q.h.rotation.x=-.5})},
 arriba(v,t){const o=osc(t),k=Math.floor(B(t))%2;v.g.position.x=v.x0+o*.15;v.g.position.y=hop(t)*.2;v.g.rotation.z=-o*.08;v.up.rotation.z=o*.16;v.head.rotation.z=o*.22;v.arms.forEach((q,i)=>{const u=i==k?ss(t%BT,0,.16):1-ss(t%BT,0,.16);q.a.rotation.z=(i?1:-1)*lerp(.5,2.55,u);q.a.rotation.x=-.25;q.h.rotation.z=Math.sin(t*25)*.12*u})},
 ola(v,t){v.g.position.y=hop(t)*.1;const o=osc(t);v.head.rotation.z=o*.3;v.head.position.x=o*.09;v.up.rotation.z=-o*.08;v.arms.forEach((q,i)=>{const w=Math.sin(B(t)*Math.PI+i*Math.PI);q.a.rotation.z=(i?1:-1)*(1.5+.38*w);q.a.rotation.x=-.3;q.h.rotation.z=(i?1:-1)*(.65*w);q.f.forEach((f,j)=>f.rotation.x=-.35+.4*Math.sin(t*12+j))})},
 giro(v,t,t0){const u=t-t0;v.g.rotation.y=ss(u,0,1)*Math.PI*2+ss(u,1,1.9)*Math.PI*2;v.g.position.y=.1+.16*hop(t);v.g.rotation.z=.05*osc(t);v.arms.forEach((q,i)=>{q.a.rotation.z=(i?1:-1)*(1.35+.25*osc(t));q.a.rotation.x=0});v.head.rotation.z=.15*osc(t)}};
const V=(s,o)=>{const v=Visita(s,o);v.x0=o.x||0;return v};
const baila=(p,t,i)=>{const o=osc(t)*(i%2?-1:1);p.idle(t,i);p.g.position.y=hop(t)*.12;p.up.rotation.z=o*.16;p.head.rotation.z=-o*.18;p.arm(0,-1.7+o*.9,.35);p.arm(1,-1.7-o*.9,.35);p.face('grin')};
const plaza=(o={})=>{const q=pueblo(1,{i:2.1,win:1,fx:2.3,fz:10.5,...o});return q};
// 1. la calle, antes de la música
shot(0,()=>{const{s,f,m}=plaza({i:1.7});const v=V(s,{z:14});v.up.rotation.x=.12;return[s,t=>{m(t);f(t>1&&Math.floor((t-1)/.125)%2?.25:1);v.head.rotation.z=.1*Math.sin(t*1.5);mv([1.1,1,21.6],[.6,1.3,19.9],[0,1.9,14],[0,2,14],t/2,42)}]});
// 2. entra la música
shot(2,()=>{const{s,f,m}=plaza();const v=V(s,{z:14}),d=disco(s,0,14);return[s,t=>{t+=2;m(t);f(.7+.5*golpe(t));d(t);pasos.lado(v,t);mv([0,1.5,21.2],[0,1.6,20.2],[0,2,14],[0,2,14],(t-2)/2,42)}]});
shot(4,()=>{const{s,f,m}=plaza();const v=V(s,{z:14}),d=disco(s,0,14);return[s,t=>{t+=4;m(t);f(.7+.5*golpe(t));d(t);pasos.arriba(v,t);mv([-1.6,.7,19.8],[1.4,.8,19.6],[0,2.45,14],[0,2.45,14],(t-4)/2,46)}]});
shot(6,()=>{const{s,f,m}=plaza();const v=V(s,{z:14}),d=disco(s,0,14);return[s,t=>{t+=6;m(t);f(1);d(t);pasos.ola(v,t);mv([.3,3.1,18.4],[-.1,3.1,17.6],[0,2.95,14],[0,3.0,14],(t-6)/2,38)}]});
// 3. los vecinos espían
shot(8,()=>{const{s,f,m}=plaza();const v=V(s,{z:11.5}),d=disco(s,0,11.5);box(s,5,1.0,.35,'#6d6486',0,.5,16.4,.03);const K=[P(s,nico({x:-.5,z:15.95,ry:Math.PI})),P(s,C.rosa({x:.5,z:15.95,ry:Math.PI}))];pt(s,'#9fb4ff',9,6,0,2.6,18.2);return[s,t=>{t+=8;m(t);f(1);d(t);pasos.arriba(v,t);K.forEach((k,i)=>{k.idle(t,i);const u=t>9?1:0;k.g.position.y=u*hop(t)*.1;k.head.rotation.z=(i?-1:1)*osc(t)*.24*(.3+u*.7);k.head.rotation.y=(t<9?0:(i?1:-1)*.0)});mv([0,1.75,20.6],[0,1.75,19.8],[0,1.95,12],[0,1.95,12],(t-8)/2,40)}]});
shot(10,()=>{const{s,f,m}=plaza();const v=V(s,{z:14}),d=disco(s,0,14);return[s,t=>{t+=10;m(t);f(.7+.5*golpe(t));d(t);pasos.giro(v,t,10);mv([1.3,.45,19.6],[-1,.45,19.2],[0,2.1,14],[0,2.2,14],(t-10)/2,48)}]});
// 4. todos bailan
shot(12,()=>{const{s,f,m}=plaza();const v=V(s,{z:13.4}),d=disco(s,0,14.5);const K=[P(s,nico({x:-1.0,z:15.6,ry:.12})),P(s,C.rosa({x:1.0,z:15.6,ry:-.12}))];return[s,t=>{t+=12;m(t);f(.7+.5*golpe(t));d(t);pasos.arriba(v,t);K.forEach((k,i)=>baila(k,t,i));mv([0,1.4,23],[0,1.4,22],[0,1.85,14],[0,1.9,14],(t-12)/2,44)}]});
// 5. silencio
shot(14,()=>{const{s,f,m}=plaza({win:0,i:1.9});f(0);const v=V(s,{z:13.4,ry:2.6});return[s,t=>{m(t);v.g.rotation.y=2.6;v.head.rotation.y=-2.6*ss(t,.45,.9);mv([0,1.4,21],[0,1.5,20.4],[0,1.9,14],[0,2.1,14],t,42)}]});
shot(15,()=>{const{s,m}=plaza({win:0,i:2.3});const v=V(s,{z:14.5});pt(s,'#b8c6ff',7,5,-1,3.5,16.5);return[s,t=>{m(t);v.up.rotation.x=.12;v.head.rotation.z=.24*ss(t,.25,.4);mv([0,3.05,16.7],[0,3.05,16.4],[0,3.02,14.5],[0,3.04,14.5],t,38,37,Math.sin(t*60)*.012*Math.exp(-t*5))}]});
const extra=t=>{const T2=[[.1,1.95,[['Si','#fff'],['oyes','#fff'],['música','#ffc23f']],[['de','#fff'],['noche...','#5fd0ff']]],[2.05,3.9,[['NO','#ff4d4d'],['salgas','#fff']],[['a','#fff'],['mirar','#fff']]],[8.1,9.8,[['No','#fff'],['mires...','#ff4d4d']],null],[12.1,13.9,[['Bueno,','#fff'],['un','#fff']],[['ratito','#ffc23f']]],[15.1,16,[['Ya','#fff'],['te','#fff'],['vio','#ff4d4d']],null]].find(q=>t>=q[0]&&t<q[1]);if(!T2)return;const k=.82+.18*pop(t,T2[0]-.05,.16);txt(T2[2],1400,k,112);if(T2[3])txt(T2[3],1520,k,112)};
