import{banda}from'../motor/son.mjs';const D=JSON.parse(await(await import('fs')).promises.readFile('piedra/dur.json')).dur,m=banda(D),f=banda(D),PI=Math.PI;
// marcha terca en sol menor, con tuba y pasos pesados; cuando el sombrero aparece, la misma melodía suena en sol mayor
const A=[[43,55,58,62],[39,55,58,63],[36,55,60,63],[38,54,57,62]],B=[[43,55,59,62],[40,55,59,64],[36,55,60,64],[38,54,57,62]],Ta=[74,79,77,75,74,72,70,72,74,70,67,69,70,72,69,66],Tb=[74,79,78,76,74,72,71,72,74,71,67,69,71,72,74,66];
const terca=(t0,t1,g=1,b=.4,mel=1)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=A[(k>>2)%4];m.tuba(t,c[0]+(k%2?-5:0),.26,.21*g);if(k%2)[1,2,3].forEach(i=>m.punteo(t,c[i],.065*g,(i-2)*.4));if(mel){m.punteo(t,Ta[k%16],.12*g,.1);if(k%4==3)m.punteo(t+b*.5,Ta[(k+1)%16],.08*g,.1)}if(k%4==0)m.kick(t,.22*g)}};
const carrera=(t0,t1,g=1,b=.17)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=A[(k>>3)%4];m.punteo(t,c[1+[0,1,2,1][k%4]],.085*g,k%2?.35:-.35);if(k%4==0){m.tuba(t,c[0],.18,.2*g);m.kick(t,.26*g)}if(k%4==2)m.clap(t,.08*g);if(k%16==0)m.pad(t,[c[1],c[2],c[3]],b*16.5,.04*g,.3)}};
const dulce=(t0,t1,g=1,b=.5)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=B[(k>>2)%4];if(k%4==0){m.pad(t,[c[1],c[2],c[3]],Math.min(b*4.4,t1-t+.6),.042*g,.6);m.piano(t,c[0],.1*g,3)}m.caja(t,Tb[k%16],.1*g,1.5);m.punteo(t+b*.5,c[1+k%3],.05*g,.2)}};
const pasoG=(t,g=.4)=>f.put(t,.5,x=>Math.sin(2*PI*(58*x-20*x*x))*Math.exp(-x*8)+(Math.random()-.5)*.4*Math.exp(-x*40),g);
terca(0,2.2,.7,.42,0);terca(2.7,15.3,.95);m.pad(15.55,[43,50,55,58],2.4,.06,.4);m.tuba(17.6,31,.8,.3);terca(18.0,27.4,1.0,.44);m.grave(18,2,.12,36);
terca(27.8,30.8,.6,.42,0);[31.0,31.4].forEach((t,i)=>m.punteo(t,62-i*3,.1,0));m.pad(32,[43,50,55,58],2.0,.055,.3);m.punteo(34.9,67,.12,0);m.punteo(35.15,66,.12,0);carrera(35.6,36.7,.7,.15);terca(36.8,39,.6,.42,0);m.pad(39.25,[43,50,55,58],2.1,.055,.3);m.punteo(42.3,67,.12,0);m.punteo(42.55,66,.12,0);
terca(43.2,48.9,1.05,.38);m.pad(49.3,[43,50,54,57],1.1,.05,.3);carrera(51.3,62.2,1.05);carrera(62.35,65.1,.85,.15);m.pad(66.3,[43,55,59,62,67],1.6,.055,.1);
[67,71,74,79,83].forEach((n,i)=>m.caja(67.3+i*.14,n+12,.12,2));m.pad(67.3,[55,59,62,67],3.4,.05,.3);[69.8,70.15].forEach((t,i)=>m.tuba(t,43-i*5,.22,.2));m.pad(70.9,[40,55,59,64],2.6,.04,.4);dulce(73.6,78.2,.85,.52);
{const b=.2;for(let k=0;78.35+k*b<82.1;k++){const t=78.35+k*b,c=B[(k>>3)%4];if(k%4==0){m.tuba(t,c[0],.18,.19);m.kick(t,.2)}else m.punteo(t,c[1+k%3]+12,.07,(k%3-1)*.4);if(k%2==0)m.caja(t,Tb[(k>>1)%16]+0,.11,.9)}}
dulce(82.25,87.1,1);m.pad(86.4,[43,55,59,62,67],1.3,.05,.3);terca(87.9,90.0,.6,.4);m.caja(91.1,79,.12,1.6);m.caja(91.25,83,.12,1.6);m.caja(92.6,86,.09,1.6);dulce(93.4,D-1.0,.7,.45);m.tuba(D-.9,43,.5,.22);m.caja(D-.9,79,.14,1.4);
// efectos
const roce=(t,d,g=.2)=>{let a=0;f.put(t,d,x=>{const r=Math.random()*2-1;a+=.11*(r-a);return a*2.6*(.6+.4*Math.sin(x*41))*Math.min(1,x*10)*Math.min(1,(d-x)*8)},g)};
const cua=(t,g=.2)=>{let a=0,ph=0;f.put(t,.2,x=>{ph+=(310-280*x)/44100;const w=2*(ph%1)-1;a+=.38*(w-a);return a*(.65+.35*Math.sin(2*PI*62*x))*Math.sin(PI*Math.min(1,x/.2))**.6},g)};
const ja=(t,a=170,g=.12,n=5)=>{for(let i=0;i<n;i++){let ph=0;f.put(t+i*.15,.1,x=>{ph+=(a*(1.15-i*.05)-x*300)/44100;return(Math.sin(2*PI*ph)+.6*Math.sin(4*PI*ph)+.4*Math.sin(6*PI*ph)+(Math.random()-.5)*.3)*Math.sin(PI*x/.1)*.5},g)}};
f.pop(2.38,.35,220);roce(2.4,.5,.2);pasoG(3.95,.35);f.pop(5.6,.1);f.tic(7.6,.05);roce(8.9,2,.1);for(let i=0;i<8;i++)f.crujido(8.9+i*.26,.06);f.pasos(11.2,6,.3,.09);f.fus(13.5,.7,.1);f.pop(14.7,.16);
roce(16.3,1.4,.13);pasoG(17.2,.5);f.ding(18.5,60,.12);f.pasos(19.8,3,.33,.12);pasoG(20.7,.25);f.crujido(22.2,.08);f.crujido(24,.08);f.pop(26.3,.2);f.tic(29.8,.05);f.tic(30.2,.05);f.tic(30.6,.05);f.fus(30.85,.2,.08);cua(31.1,.2);f.golpe(33,.1);cua(35.1,.12);
f.pasos(35.6,8,.14,.13);cua(38.15,.18);cua(38.45,.22);f.golpe(40.3,.1);f.pop(42.1,.14,200);[43.4,44.25,44.85].forEach(t=>{pasoG(t,.55);roce(t,.4,.22)});roce(45.8,1.1,.28);f.viento(46,1.1,.12);f.fus(47.2,.55,.3,0);pasoG(47.8,.95);f.golpe(47.8,.5);f.crujido(47.85,.4);f.crujido(48.0,.3);
f.crujido(50.44,.6);f.golpe(50.46,.4);roce(50.8,.45,.2);roce(51.2,4.3,.32);m.grave(51.2,14.2,.16,40);for(let i=0;i<9;i++)pasoG(51.6+i*.42,.22+.03*i);f.susto(54.4,.12,.8);f.pasos(55.7,8,.16,.14);f.pasos(57.1,8,.16,.14);roce(58.6,6.6,.13);f.crujido(60,.1);f.crujido(61.6,.12);f.golpe(62.35,.12);f.golpe(63.45,.12);
[65.4,65.7,65.95].forEach((t,i)=>f.crujido(t,.2+.1*i));f.crujido(66.32,.7);f.golpe(66.32,.75);pasoG(66.9,.4);[67.3,67.42,67.54,67.66].forEach((t,i)=>f.ding(t,[86,90,93,98][i],.04));f.boing(69.8,.12);f.pop(74.4,.14);f.tic(72.1,.03);
ja(78.4,165);ja(79.3,140,.13,6);ja(80.3,175,.12,6);pasoG(81.0,.4);f.golpe(81.02,.25);pasoG(81.2,.4);f.golpe(81.22,.25);ja(81.5,150,.09,4);
pasoG(82.4,.35);roce(82.4,.4,.15);f.pajaros&&0;f.crujido(84.4,.05);ja(85.3,150,.05,4);[88.5,88.9].forEach(t=>f.fus(t,.14,.09));f.golpe(89.0,.12);f.pop(91.07,.32,360);f.pop(94.3,.1,700);cua(D-1.1,.1);
m.guardar('piedra/mus.wav');f.guardar('piedra/fx.wav');
