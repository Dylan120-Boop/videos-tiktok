// ===== elenco de TikTok: se incluye solo con TK=1 (motor/build.sh). Cambia quién sale en cada episodio sin tocar las escenas. =====
// Dante es el protagonista fijo: piel clara, pelo negro, capucha roja con un rayo. Sin poncho ni gorro (pedido de Dylan, 2026-12-28).
const CLARA='#f7d3b8',NEGRO='#17141c';
const DANTE={quien:'dante',capucha:'#e5322d',rayo:'#ffd21f',shirt:'#e5322d',sleeve:'#e5322d',pants:'#262833',shoe:'#f6f6f6',hair:NEGRO,brow:NEGRO,style:'spiky',skin:CLARA,iris:'#5a3a22',liso:1};
const FIJOS={
 vale:{quien:'vale',fem:1,capucha:'#7b4ee0',rayo:'#7ff0d8',shirt:'#7b4ee0',sleeve:'#7b4ee0',skirt:'#2b2f45',trim:'#7ff0d8',shoe:'#ff6fae',hair:'#6b2f1c',brow:'#4f2114',style:'long',skin:'#fbdcc6',iris:'#3f9a56',pecas:1,liso:1},
 rulo:{quien:'rulo',capucha:'#22a06b',rayo:'#ffffff',shirt:'#22a06b',sleeve:'#22a06b',pants:'#35507e',shoe:'#ffb52e',hair:'#e0702a',brow:'#b5521a',style:'x',rulos:1,skin:'#fbd9c0',iris:'#3f7fd0',pecas:1,liso:1},
 papa:{quien:'papa',shirt:'#2f62b8',sleeve:'#2f62b8',pants:'#2a2d3a',shoe:'#3a2a22',hair:NEGRO,brow:NEGRO,barba:1,stache:0,style:'x',skin:'#f0c6a6',iris:'#5a3a22'},
 mama:{quien:'mama',fem:1,shirt:'#ffffff',sleeve:'#ffffff',skirt:'#d8405a',trim:'#ffd24a',shoe:'#d8405a',hair:NEGRO,brow:NEGRO,style:'long',skin:CLARA,iris:'#5a3a22'},
 abuela:{quien:'abuela',fem:1,glasses:1,shirt:'#2fa89c',sleeve:'#2fa89c',skirt:'#6a4ab0',trim:'#ffffff',shoe:'#6a4ab0',hair:'#f1eef0',brow:'#d8d2d8',style:'bun',skin:'#f3cbb0',iris:'#5a3a22'},
 abuelo:{quien:'abuelo',shirt:'#e8962e',sleeve:'#e8962e',pants:'#44506a',shoe:'#3a2a22',hair:'#f1eef0',brow:'#e2dce2',stache:1,barba:0,skin:'#f3cbb0',iris:'#5a3a22'},
 tioAbuelo:{quien:'tioAbuelo',shirt:'#2e8fd0',sleeve:'#2e8fd0',pants:'#5a4632',shoe:'#3a2a22',hair:'#cfd3dc',brow:'#c2c6d0',barba:1,style:'bald',skin:'#eec0a2',iris:'#5a3a22'},
 lucia:{quien:'lucia',fem:1,shirt:'#f2b21f',sleeve:'#ffffff',skirt:'#262833',trim:'#e5322d',shoe:'#e5322d',hair:NEGRO,brow:NEGRO,style:'long',skin:CLARA,iris:'#5a3a22'},
 profe:{quien:'profe',fem:1,glasses:1,shirt:'#ff8a1f',sleeve:'#ff8a1f',skirt:'#2f8f86',trim:'#ffffff',shoe:'#2f8f86',hair:'#2a1712',brow:'#2a1712',style:'bun',skin:'#a9683f',iris:'#3a2010'},
 panadero:{quien:'panadero',shirt:'#ffffff',sleeve:'#ffffff',pants:'#7aa0c8',hair:'#d98a2b',brow:'#b56a1a',stache:1,skin:'#fbd3ba',iris:'#3f7fd0'},
 rosa:{quien:'rosa',fem:1,shirt:'#ff6fae',sleeve:'#ff6fae',skirt:'#ffffff',trim:'#ff6fae',shoe:'#d8405a',hair:'#8d93a6',brow:'#7d8396',style:'bun',skin:'#eab596',iris:'#3f8f6a'},
 chucho:{quien:'chucho',gorra:'#2f6fd8',shirt:'#f3f0e6',sleeve:'#f3f0e6',pants:'#3f6f4a',hair:'#6a6470',stache:1,skin:'#d99c74',iris:'#4a2f1a'},
 vecino:{quien:'vecino',shirt:'#2fb0c8',sleeve:'#2fb0c8',pants:'#4a4460',hair:'#4a2a18',stache:0,style:'spiky',skin:'#8a5636',iris:'#2f1a10'},
 vecina:{quien:'vecina',fem:1,shirt:'#48b86a',sleeve:'#48b86a',skirt:'#3a4a8a',trim:'#ffffff',shoe:'#3a4a8a',hair:'#c9812f',brow:'#a5641c',style:'long',skin:'#f3c3a2',iris:'#3f7fd0'},
};
// ropa original -> personaje nuevo; cada episodio puede cambiarlo en CASTING
const COMUN={'#5a7ac8':'profe','#c23f6a':'profe','#e8703a':'vecino','#3f9ad0':'vecino','#5a8a4a':'vecino','#ffffff':'panadero','#f6efe6':'panadero','#f6efe2':'panadero','#f3e3c8':'rosa','#e8e0cc':'chucho','#b99ad6':'abuela','#e88aa8':'abuela','#2f8f6b':'vecina','#f4c430':'rulo','#4f9ac0':'chucho','#3f7fd1':'rulo'};
const NUEVOS={'#12a8b8':'dante','#2fa87a':'mama','#d8503a':'papa','#ffd23a':'lucia','#4a8ad0':'abuelo'}; // la familia de elenco.js (episodios desde el hipo)
const CASTING={
 uvas:NUEVOS,maleta:NUEVOS,hoyo:NUEVOS,hipo:NUEVOS,taper:NUEVOS,mama:NUEVOS,devolver:NUEVOS,abuelos:{...NUEVOS,'#ffc83a':'abuelo'},llegando:NUEVOS,sombras:{...NUEVOS,'#4a78c8':'papa'},casa:NUEVOS,sopa:NUEVOS,chancla:NUEVOS,salud:NUEVOS,puerta:NUEVOS,muestra:NUEVOS,
 lluvia:{'#ffc93a':'dante','#3f8f6a':'papa','#d8405a':'mama'},
 llama:{'#ffc93a':'dante','#3f8f6a':'papa'},
 piedra:{'#ff9a3a':'dante','#c2503f':'abuelo','#3f8f7a':'tioAbuelo'},
 medias:{'#ffd24a':'dante'},
 bici:{'#2fb8a8':'dante','#8a5ad0':'abuelo'},
 adios:{'#ffc93a':'dante','#3fa89c':'mama','#2f6ab8':'papa'},
 abrazo:{'#2f8fd0':'dante'},
 eco:{'#2fa86a':'dante','#c2503f':'mama'},
 boton:{'#7a5ae0':'dante','#ff6a9a':'vale'},
 recuerdos:{'#2f8a86':'papa','#ef6a3a':'dante'},
 turnos:{'#2fa89c':'dante'},
 gravedad:{'#ffb52e':'dante','#e8437a':'lucia'},
 gallina:{'#ffd6e6':'vale'},
 carbon:{'#4fa85a':'dante','#e8505a':'lucia','#f0e2c4':'rulo'},
 fuego2:{'#4fa85a':'dante','#e8505a':'lucia','#f0e2c4':'rulo'},
 noche:{'#4fa85a':'dante','#e8505a':'lucia','#f0e2c4':'rulo'},
};
const REPARTO={...COMUN,...(CASTING[EPISODIO]||{})};
const DE_ELLA=['panadero','rulo','vecino','chucho'],NUEVO=(CASTING[EPISODIO]||{})['#12a8b8']; // en los episodios nuevos, una mujer nunca se cambia por un hombre
globalThis.ELENCO=o=>{const n=REPARTO[o.shirt];if((NUEVO&&((o.fem&&DE_ELLA.includes(n))||o.straw))||o.quien||!n){return{...o,bowler:0,straw:0}}const q=n=='dante'?DANTE:FIJOS[n],viejo=n=='dante'&&o.barba?{hair:o.hair,brow:o.brow,barba:1,glasses:o.glasses}:{};
 const r={...o,bowler:0,straw:0,chullo:0,poncho:0,bufanda:0,saturno:0,robe:0,veil:0,bow:0,fem:0,skirt:0,glasses:0,barba:0,stache:0,sleeve:0,...q,...viejo};if(EPISODIO=='carbon'&&n=='abuela')r.shoe=r.pants=r.skin;if(o.hair=='#38d040')r.hair=r.brow=o.hair;if(o.style=='bald'&&n!='dante'&&o.leg<.2)r.style='bald';return r};
const rayo=(p,c,x,y,z,s)=>{const f=new T.Shape();[[.02,.13],[-.075,-.015],[-.01,-.015],[-.035,-.13],[.075,.03],[.008,.03],[.06,.13]].forEach(([a,b],i)=>i?f.lineTo(a*s,b*s):f.moveTo(a*s,b*s));const m=add(p,new T.ExtrudeGeometry(f,{depth:.018,bevelEnabled:false}),new T.MeshStandardMaterial({color:c,roughness:.5,emissive:c,emissiveIntensity:.18}),x,y,z);return m};
globalThis.VISTE=(me,o)=>{const osc=(h,k)=>{const z=new T.Color(h);z.offsetHSL(0,0,k);return '#'+z.getHexString()};
 if(o.capucha){const c=o.capucha,h=add(me.up,new T.TorusGeometry(.225,.085,12,28),c,0,.57,-.045);h.rotation.x=Math.PI/2-.22;h.scale.y=.88;const b=sph(me.up,.23,osc(c,-.05),0,.47,-.2);b.scale.set(1.1,.95,.55);
  [-1,1].forEach(d=>{const k=cyl(me.up,.013,.013,.2,'#ffffff',d*.09,.42,.185,8);k.rotation.z=d*.06;sph(me.up,.02,'#ffffff',d*.096,.32,.187);box(me.arms[d<0?0:1],.284,.05,.314,'#ffffff',0,-.22,0,.015)});
  if(!o.skirt)box(me.up,.4,.15,.03,osc(c,-.07),0,.1,.172,.03);rayo(me.up,o.rayo,0,.24,.176,.95)}
 if(o.pecas)[-1,1].forEach(d=>[[.17,.165],[.215,.18],[.2,.135]].forEach(([x,y])=>{const m=sph(me.head,.0095,'#c9794f',d*x,y,.272);m.scale.z=.3;m.castShadow=false}));
 if(o.rulos){const R=rng(11);for(let i=0;i<34;i++){const a=i/34*6.283*5,v=i/34,r=.36*Math.sqrt(1-(v*.95)**2);if(Math.cos(a)>.3&&v<.35)continue;const m=sph(me.head,.095+R()*.03,o.hair,Math.sin(a)*r,.47+v*.33,Math.cos(a)*r*.88-.02)}}
 if(o.gorra){const g=grp(me.head,0,.5,-.02),a=add(g,new T.SphereGeometry(.4,28,14,0,7,0,1.57),o.gorra,0,.03,0);a.scale.set(1.04,.78,.95);const v=cyl(g,.27,.27,.035,osc(o.gorra,-.08),0,.045,.33,28);v.scale.set(1.05,1,.95);sph(g,.03,'#ffffff',0,.35,0)}
};
