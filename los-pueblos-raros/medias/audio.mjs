import{banda}from'../motor/son.mjs';const D=79,m=banda(D),f=banda(D);const PI=Math.PI;
// comedia que corre: tuba y punteo saltarín en fa; el mismo tema, lento en caja de música, es el cuento de la abuela
const C=[[41,57,60,65],[46,58,62,65],[43,55,58,62],[36,55,58,64]],MEL=[77,81,84,81,82,79,77,74,76,79,82,79,77,72,74,76];
const corre=(t0,t1,g=1,b=.17,mel=1)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>4)%4];if(k%4==0)m.tuba(t,c[0]-(k%8?5:0)+(c[0]<40?12:0),.2,.2*g);if(k%4==2)[1,2,3].forEach(i=>m.punteo(t,c[i],.07*g,(i-2)*.4));if(k%2==1)m.tic?m.tic(t,.03*g,5200):0;if(mel&&(k%8==0||k%8==3||k%8==6)){m.caja(t,MEL[(k>>2)%16],.085*g,.7);m.punteo(t,MEL[(k>>2)%16]-12,.06*g,0)}}};
const cuento=(t0,t1,g=1,b=.42)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>2)%4];if(k%4==0)m.pad(t,[c[1],c[2],c[3]],Math.min(b*4.3,t1-t+.4),.042*g,.4);m.caja(t,MEL[k%16],.11*g,1.7);if(k%2==0)m.punteo(t,c[1+(k>>1)%3]-12,.05*g,.2)}};
corre(.05,9.9);m.tuba(10.05,41,.5,.2);m.tuba(10.6,40,.5,.2);m.tuba(11.1,39,.7,.2);corre(11.9,16.4,1.12,.15);corre(16.5,18.6,.9);
cuento(18.7,25.75,1);m.pad(25.85,[53,57,60,64],1,.03,.3);cuento(26.85,29.6,.85);corre(29.95,31.6,.85);m.caja(31.7,77,.13,1);m.caja(32.55,84,.14,1.2);[72,74,76,77].forEach((n,i)=>m.punteo(33.4+i*.28,n,.09,0));corre(35.45,42,1);
cuento(42.1,47,.8,.4);cuento(47.3,70.9,.95,.62);
corre(71.35,73.7,1,.17);corre(73.8,75.2,.8,.2);corre(75.3,78.6,1.2,.14);m.tuba(78.6,41,.4,.25);
f.pasos(.1,3,.14,.14);for(let i=0;i<14;i++)f.golpe(.15+i*.21,.06);f.pasos(3.3,1.8,.22,.12);f.hervir(3.3,1.9,.06);for(let i=0;i<8;i++)f.pop(3.4+i*.22,.05);f.pasos(5.2,2.7,.13,.12);for(let i=0;i<20;i++)f.fus(5.3+i*.13,.09,.07);
[8.5,9.0,9.5].forEach(t=>f.golpe(t,.4));f.crujido(8.7,.2);f.crujido(9.3,.18);f.ding(10.1,60,.06);f.tic(10.7,.06);f.tic(11.2,.06);for(let i=0;i<11;i++)f.golpe(12.0+i*.235,.32);f.pasos(11.9,2.6,.12,.14);f.crujido(12.8,.2);
for(let i=0;i<9;i++)f.tic(14.7+i*.19,.05,2600);f.pasos(16.5,2.1,.15,.1);[16.6,17.2,17.8].forEach(t=>f.pop(t,.12));f.fus(20,.3,.12);f.fus(22.1,.4,.1);f.pasos(22.2,2,.3,.07);f.ding(24.9,86,.05);f.golpe(26.95,.14);f.fus(26.9,.25,.18);f.pop(29.1,.25);
const trompa=(t,g=.16,a=420)=>{let p=0;f.put(t,.5,x=>{p+=(a+260*Math.sin(PI*x/.5)+18*Math.sin(x*60))/44100;const s=((p%1)*2-1)*.6+Math.sin(PI*4*p)*.4;return s*Math.sin(PI*x/.5)**.6},g)};
f.pasos(30,1.6,.22,.1);trompa(30.75,.1);f.pop(31.7,.25);f.ding(32.56,88,.14);trompa(32.9,.1,520);f.pop(34.1,.2);trompa(36.0,.05,380);f.golpe(36.75,.12);f.fus(36.85,.35,.16);for(let i=0;i<7;i++)f.crujido(37.95+i*.16,.12);f.pop(39.35,.25);f.ding(39.4,79,.08);f.pasos(40.2,1.8,.16,.12);for(let i=0;i<7;i++)f.pop(40.3+i*.25,.06);
f.golpe(43.3,.1);f.viento(47.2,3.2,.16);f.crujido(50.4,.06);f.fus(53.4,.4,.16);f.ding(53.9,84,.07);f.ding(56.5,0+79,.03);f.ding(58.5,91,.05);[60.7,60.78,60.87].forEach((t,i)=>f.ding(t,84+i*4,.08));f.fus(60.4,.6,.14);f.pasos(61.2,2.4,.38,.06);trompa(65,.035,300);f.golpe(66.1,.13);f.fus(65.9,.25,.14);f.tic(70.35,.12,2000);
f.pop(71.35,.3);for(let i=0;i<9;i++)f.pop(71.4+i*.2,.07);f.pasos(73.9,1.3,.26,.1);let z=0;f.put(74.4,4.5,x=>{const r=Math.random()*2-1;z+=.09*(r-z);return z*3*Math.min(1,x/1.1)*Math.min(1,(4.5-x)*3)*(1+.35*Math.sin(x*9))},.36);f.pasos(75.7,2.9,.11,.16);[75.9,76.7,77.5].forEach(t=>f.pop(t,.12));
m.guardar('medias/mus.wav');f.guardar('medias/fx.wav');
