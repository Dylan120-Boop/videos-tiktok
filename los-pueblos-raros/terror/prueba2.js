// banco de pruebas de calidad: node terror/prueba2.cjs 0,1,2
import {T,H,V} from './gente.js';import {luces} from './muneco.js';
const W=1080,H0=1350,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H0);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
const s=new T.Scene();s.background=new T.Color('#141b28');s.add(new T.HemisphereLight('#8fa8d8','#40302c',1.0));const k=new T.SpotLight('#ffe2c0',60,20,.6,.6);k.position.set(2,3.4,4);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.bias=-.0008;k.shadow.normalBias=.01;s.add(k);const b=new T.PointLight('#6f95ff',10,9);b.position.set(-2,2,-1.5);s.add(b);const su=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({color:'#2c3038'}));su.rotation.x=-1.57;su.receiveShadow=true;s.add(su);
const c=new T.PerspectiveCamera(30,W/H0,.05,50);
const A=[H(s,{x:-1.05,ropa:'#7d93b3',lana:1,basta:1,pelo:'#171210'}),H(s,{x:-.35,fem:1,ropa:'#d8cdb8',lana:1,peinado:'largo',pelo:'#1c1412'}),H(s,{x:.35,ropa:'#6b5a48',abrigo:'#3c4048',peinado:'calvo',lentes:1,edad:.7}),H(s,{x:1.05,fem:1,ropa:'#7a4a78',abrigo:'#41523a',peinado:'moño',pelo:'#a9a49c',edad:1,bufanda:'#c48a2a'})];
window.frame=i=>{A.forEach((a,j)=>{a.base();a.tr.rotation.y=0});const P=(x,y,z,tx,ty,tz,f)=>{c.fov=f;c.updateProjectionMatrix();c.position.set(x,y,z);c.lookAt(tx,ty,tz)};
if(i==0)P(0,1.1,6,0,.9,0,27);
if(i==1){A.forEach((a,j)=>a.camina(j*.2+.1));P(-1.4,1.3,5,0,.9,0,30)}
if(i==2){A.forEach((a,j)=>{a.brazo(0,-2.6,.2,-.5);a.ik(1,V(.05,1.2,.35),[.6,-.8,0]);a.br[0].m.puño(1);a.br[1].m.puño(.1)});P(0,1.5,4.2,0,1.3,0,32)}
if(i==3){A.forEach(a=>a.sienta());P(1.8,1.3,3.9,0,.75,.2,30)}
if(i==4)P(-.7,1.62,2.1,-.7,1.58,0,34);if(i==5)P(.7,1.62,2.1,.7,1.58,0,34);
if(i==6){A[0].ik(1,V(.1,1.3,.4),[.6,-.8,0]);A[0].palma(1,0);A[0].br[1].m.puño(.15);A[0].ik(0,V(-.12,1.3,.4),[-.6,-.8,0]);A[0].br[0].m.puño(.9);P(-1.05,1.4,1.6,-1.05,1.3,.3,24)}
r.render(s,c);return r.domElement.toDataURL('image/jpeg',.92).slice(23)};
