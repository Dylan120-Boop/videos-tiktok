import{banda}from'../motor/son.mjs';const D=29.6,m=banda(D),f=banda(D);
// marcha de juguete en do: torpe mientras el tío se encoge, con bombo cuando entrena
const C=[[36,60,64,67],[41,60,65,69],[43,59,62,67],[36,60,64,67]],b=.36,M=[72,null,76,79,77,76,74,null,74,77,79,83,84,79,76,72];
const marcha=(t0,t1,g=1,r=0)=>{for(let k=0;t0+k*b*2<t1;k++){const t=t0+k*b*2,c=C[(k>>1)%4];m.tuba(t,c[0]+(k%2?7:0),.2,.2*g);[1,2,3].forEach(i=>m.punteo(t+b,c[i],.08*g,(i-2)*.4));const n=M[k%16];if(n){m.caja(t,n,.09*g,.8);if(k%4==3)m.caja(t+b,n+2,.05*g,.5)}if(r){m.kick(t,.3);m.clap(t+b,.07);m.hat(t+b*.5,.03);m.hat(t+b*1.5,.03)}}};
marcha(.05,4.7,.85);marcha(4.95,7.0,.7);[7.3,7.8,8.3,8.8].forEach((t,i)=>{m.tuba(t,43-i*2,.25,.17);m.punteo(t+.25,64-i*2,.09)});
[76,72,67].forEach((n,i)=>m.caja(9.5+i*.55,n,.08,1.6));m.pad(9.45,[48,55,60,64],1.95,.04,.4);
for(let k=0;k<8;k++){m.tuba(11.42+k*.2,k%2?43:36,.14,.2);m.punteo(11.52+k*.2,72+(k%4),.08)}
[60,64,67,72].forEach((n,i)=>m.caja(13.1+i*.14,n+12,.09,1.2));m.pad(13.1,[48,55,64,67],2.2,.05,.4);marcha(15.4,21.7,.9,1);marcha(21.85,24.0,.7);marcha(24.1,28.2,1,1);[48,60,64,67,72].forEach(n=>m.piano(28.75,n,.13,.8));m.caja(28.78,96,.1,.7);
f.ding(.02,79,.08);[.9,1.62,2.18,2.68,3.3].forEach((t,i)=>{f.fus(t-.08,.16,.18);if(i)f.put(t,.28,x=>Math.sin(6.283*(720-i*60-900*x)*x)*Math.exp(-x*7),.13)});
f.pop(5.0,.18,380);for(let i=0;i<8;i++){f.golpe(7.36+i*.19,.16);f.crujido(7.38+i*.19,.08)}f.put(9.6,.9,x=>Math.sin(6.283*(90+14*Math.sin(x*3.4))*x)*Math.sin(Math.PI*x/.9),.12);f.put(10.7,.6,x=>Math.sin(6.283*(260-120*x)*x)*Math.sin(Math.PI*x/.6),.05);
f.cacareo(11.42,.22);f.pasos(11.45,14,.11,.14);f.cacareo(12.25,.2);f.pasos(13.05,6,.15,.12);f.ding(13.95,88,.13);
f.crujido(15.9,.14);f.fus(16.05,.6,.2);f.ding(16.7,84,.1);f.cacareo(18.35,.2);f.fus(18.35,.4,.25);f.golpe(18.76,.3);f.ding(18.8,86,.12);
[20.3,21.25].forEach(t=>{f.golpe(t,.2);f.tic(t+.02,.1,1500)});f.coc(20.0,.13);f.fus(21.75,.2,.16);f.susto(22.62,.1,.8);f.coc(22.62,.16,420,.2);f.pasos(22.9,4,.14,.12);f.pop(24.1,.3,380);f.pop(27.36,.3,420);f.ding(27.5,86,.1);
m.guardar('anuncio-gimnasio/mus.wav');f.guardar('anuncio-gimnasio/fx.wav');
