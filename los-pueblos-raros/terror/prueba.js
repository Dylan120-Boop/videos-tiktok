import {T,H,V,TODOS,mano,boca,box,add} from './gente.js';import {cobrador} from './monstruo.js';
const W=1080,H0=1350,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H0);r.shadowMap.enabled=true;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
const s=new T.Scene();s.background=new T.Color('#18202e');s.add(new T.HemisphereLight('#8fa8d8','#40302c',1.1));const k=new T.SpotLight('#ffe2c0',60,20,.6,.6);k.position.set(2,3.4,4);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.bias=-.0008;s.add(k);const b=new T.PointLight('#ff3a20',12,9);b.position.set(-2,2,-1.5);s.add(b);
const c=new T.PerspectiveCamera(30,W/H0,.05,50);
const A=[H(s,{x:-1.05,ropa:'#7d93b3',capucha:'#e4d9c2',cierre:1,pelo:'#3a261a',barba:.2}),H(s,{x:-.35,fem:1,ropa:'#d8cdb8',lana:1,abrigo:'#2f6b58',peinado:'largo',pelo:'#1c1412',gorro:'#c81f28',piel:'#e0ab8c'}),H(s,{x:.35,ropa:'#6b5a48',abrigo:'#4a4038',f:{ojos:0},edad:1.4,pelo:'#b8b2a8',boina:'#5a4a3a',bufanda:'#7a2a2a',piel:'#cf9a80'}),H(s,{x:1.05,fem:1,f:{boca:0},ropa:'#7a4a78',abrigo:'#8a5a3a',peinado:'moño',pelo:'#8d8680',edad:1})];
const M=cobrador(s);
window.frame=i=>{A.forEach((a,j)=>{a.base();a.g.visible=i<6});M.g.visible=i>=6;
if(i==0){c.position.set(0,1.1,6);c.lookAt(0,.95,0)}
if(i==1){c.fov=38;c.updateProjectionMatrix();c.position.set(-.7,1.62,2.1);c.lookAt(-.7,1.58,0)}
if(i==2){c.position.set(.7,1.62,2.1);c.lookAt(.7,1.58,0)}
if(i==3){A[0].bo.abre(.9);A[0].me;A[0].parp(1.5);A[0].ceja(.35,.008);A[1].parp(1.4);A[1].ceja(.3,.006);A[0].cab(0,.5);c.position.set(-.7,1.62,2);c.lookAt(-.7,1.6,0)}
if(i==4){A.forEach(a=>a.sienta());c.position.set(1.8,1.3,3.6);c.lookAt(0,.75,.2)}
if(i==5){A.forEach((a,j)=>a.camina(j*.2+.1));A[1].ik(1,[.02,1.66,.16],[1,-.6,0]);A[1].br[1].m.puño(1,0);c.position.set(-1.2,1.4,3.6);c.lookAt(0,.95,0)}
if(i==6){M.pose(0);c.position.set(0,1.5,4.6);c.lookAt(0,1.5,0)}
if(i==7){M.pose(0);c.position.set(.2,1.95,1.5);c.lookAt(0,1.95,0)}
if(i==8){M.pose(0,.9);c.position.set(.1,1.5,1.2);c.lookAt(0,1.45,0)}
r.render(s,c);return r.domElement.toDataURL('image/jpeg',.9).slice(23)};
