// Fotos de perfil y banner de YouTube de la serie, con los mismos modelos 3D de «Los cuatro golpes».
import {T,M,add,box,cyl,sph,grp,C,P,rng,house,tree} from '../../los-cuatro-golpes/fuente/lib.js';
const N=1080;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
r.setPixelRatio(2);r.setSize(N,N);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.25;

const cerradura=(p,y,z,s)=>{const g=grp(p,0,y,z);g.scale.setScalar(s);const k=new T.MeshBasicMaterial({color:'#050308'});
  cyl(g,.1,.1,.03,k,0,.06,0,48).rotation.x=Math.PI/2;
  add(g,new T.CylinderGeometry(.035,.095,.24,4,1).rotateY(Math.PI/4),k,0,-.1,0).scale.z=.16;
  add(g,new T.TorusGeometry(.115,.014,12,48),'#8d7a5a',0,.06,0)};
const visita=(p,x,y,z,s=1)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);const K='#1b1930';
  box(g,.95,1.3,.4,K,0,-.55,0,.06);[-1,1].forEach(d=>box(g,.24,1.3,.28,K,d*.62,-.6,0,.04));
  const h=grp(g,0,.1,0);add(h,new T.CylinderGeometry(.29,.27,.8,64),'#e4dac6',0,.42,0);
  add(h,new T.SphereGeometry(.29,64,24),'#e4dac6',0,.82,0).scale.y=.42;cerradura(h,.44,.285,1.5);return{g,h}};

// Noche azul con una luna ámbar detrás: separa la silueta aunque la foto se vea muy pequeña.
const noche=(lunaY,lunaR)=>{const s=new T.Scene();const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
  const f=g.createLinearGradient(0,0,0,1024);f.addColorStop(0,'#0b1236');f.addColorStop(1,'#2d3c85');g.fillStyle=f;g.fillRect(0,0,1024,1024);
  const R=rng(11);for(let i=0;i<70;i++){g.fillStyle=`rgba(220,230,255,${.3+R()*.6})`;g.beginPath();g.arc(R()*1024,R()*800,1+R()*2,0,7);g.fill()}
  const h=g.createRadialGradient(512,lunaY,lunaR*.8,512,lunaY,lunaR*1.5);h.addColorStop(0,'rgba(255,160,50,.75)');h.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=h;g.fillRect(0,0,1024,1024);
  const l=g.createRadialGradient(512,lunaY,0,512,lunaY,lunaR);l.addColorStop(0,'#ffc04d');l.addColorStop(1,'#ff9a2b');g.fillStyle=l;g.beginPath();g.arc(512,lunaY,lunaR,0,7);g.fill();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=add(s,new T.PlaneGeometry(3.9,3.9),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,0,-3);m.castShadow=m.receiveShadow=false;
  s.add(new T.HemisphereLight('#a9b8ff','#3a2a4a',1.1));return s};
const luz=(s,c,i,x,y,z,sombra)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);if(sombra){l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-2,right:2,top:2,bottom:-2});l.shadow.bias=-.0006;l.shadow.normalBias=.03}s.add(l)};
const cam=new T.PerspectiveCamera(26,1,.1,50);

const ESCENAS={
  visita(){const s=noche(490,375);const v=visita(s,0,-.8,0,1.55);v.h.rotation.z=-.1;
    luz(s,'#fff0d8',2.3,-2,2.5,4,1);luz(s,'#ff9a3a',4,2.5,1.5,-2);luz(s,'#7f9cff',2.5,-3,1,-1.5);
    cam.position.set(0,.05,5.3);cam.lookAt(0,0,0);return s},
  nico(){const s=noche(470,385);const v=visita(s,.36,-.3,-.9,1.28);v.h.rotation.z=-.12;
    const n=P(s,C.boy({iris:'#6b3d17',x:-.3,y:-1.9,z:.35,s:1.22}));n.face('o');n.brow(.35,.03);n.look(.7,.35,.8);n.wide(1.12);n.head.rotation.y=.12;
    luz(s,'#fff0d8',2.5,-2,2.2,4,1);luz(s,'#ff9a3a',4,2.5,1.5,-2);luz(s,'#7f9cff',2.5,-3,1,-1.5);
    cam.position.set(0,.05,5.3);cam.lookAt(0,0,0);return s}};

// ---- banner de YouTube: 2560x1440, con todo lo importante en la zona segura central de 1546x423 ----
const BW=2560,BH=1440;
const bannerEscena=()=>{const s=new T.Scene();const c=document.createElement('canvas');c.width=BW;c.height=BH;const g=c.getContext('2d');
  const f=g.createLinearGradient(0,0,0,BH);f.addColorStop(0,'#0b1236');f.addColorStop(1,'#2d3c85');g.fillStyle=f;g.fillRect(0,0,BW,BH);
  const R=rng(11);for(let i=0;i<260;i++){g.fillStyle=`rgba(220,230,255,${.25+R()*.6})`;g.beginPath();g.arc(R()*BW,R()*1000,1+R()*2.2,0,7);g.fill()}
  const x=1845,y=690,q=300;const h=g.createRadialGradient(x,y,q*.8,x,y,q*1.7);h.addColorStop(0,'rgba(255,160,50,.7)');h.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=h;g.fillRect(0,0,BW,BH);
  const l=g.createRadialGradient(x,y,0,x,y,q);l.addColorStop(0,'#ffc04d');l.addColorStop(1,'#ff9a2b');g.fillStyle=l;g.beginPath();g.arc(x,y,q,0,7);g.fill();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const alto=2*Math.tan(13*Math.PI/180)*9.3;
  const m=add(s,new T.PlaneGeometry(alto*BW/BH,alto),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,0,-4);m.castShadow=m.receiveShadow=false;
  s.add(new T.HemisphereLight('#a9b8ff','#3a2a4a',1.1));
  luz(s,'#fff0d8',2.3,-2,2.5,4,1);luz(s,'#ff9a3a',4,2.5,1.5,-2);luz(s,'#7f9cff',2.5,-3,1,-1.5);
  const v=visita(s,.97,-.36,-.2,.62);v.h.rotation.z=-.1;
  const n=P(s,C.boy({iris:'#6b3d17',x:-1.02,y:-.875,z:-.2,s:.62}));n.face('o');n.brow(.35,.03);n.look(.85,.1,.85);n.wide(1.12);n.head.rotation.y=.35;n.g.rotation.y=.15;
  // el pueblo en primer plano, con las ventanas encendidas
  const w=M('#4f88a8');w.color.set('#ffcf70');w.emissive.set('#ffa632');w.emissiveIntensity=1.3;
  const col=['#8a6a9a','#6f7fb8','#a87a86','#7a8fae'],Q=rng(5);
  const p=grp(s,0,-1.22,.35);p.scale.setScalar(.2);
  for(let i=0;i<9;i++)house(p,(i-4)*3.9+(Q()-.5)*.5,0,(Q()-.5)*.35,col[i%4],3.4,2+Q()*.9,3);
  for(let i=0;i<8;i++)tree(p,(i-3.5)*3.9,2.2,.6+Q()*.3);
  const su=box(p,60,.2,14,'#39406e',0,-.1,2);su.castShadow=false;
  cam.aspect=BW/BH;cam.updateProjectionMatrix();cam.position.set(0,0,5.3);cam.lookAt(0,0,0);return s};
window.banner=async()=>{await document.fonts.load('800 90px Baloo');r.setSize(BW,BH);r.render(bannerEscena(),cam);
  const c=document.createElement('canvas');c.width=BW;c.height=BH;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(r.domElement,0,0,BW,BH);
  g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
  const t=(txt,y,px,color,borde)=>{g.font=`800 ${px}px Baloo`;g.lineWidth=borde;g.strokeStyle='#0d0814';g.strokeText(txt,1265,y);g.fillStyle=color;g.fillText(txt,1265,y)};
  t('LOS PUEBLOS',690,116,'#fff',24);t('RAROS',822,170,'#ffb53d',28);t('Cada pueblo tiene una regla',888,46,'#fff',14);
  return c.toDataURL('image/jpeg',.94).slice(23)};
window.foto=n=>{r.render(ESCENAS[n](),cam);return r.domElement.toDataURL('image/png').slice(22)};
