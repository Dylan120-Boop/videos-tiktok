import{banda}from'../motor/son.mjs';const D=82,m=banda(D),f=banda(D),PI=Math.PI;
// tensión en re menor que se queda en silencio cuando aparece la llamita; su tema es una caja de música en fa mayor
const C=[[26,50,57,62,65],[22,46,58,62,65],[29,53,57,60,65],[24,48,55,60,64]];
const tambor=(t,g=.4,k=62)=>f.put(t,.5,x=>Math.sin(2*PI*(k*x-22*x*x))*Math.exp(-x*8)+(Math.random()-.5)*.35*Math.exp(-x*45),g);
const guerra=(t0,t1,g=1,b=.21)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>4)%4];m.punteo(t,c[1+[0,2,3,2,1,2,3,2][k%8]]+(k%8==4?12:0),.075*g,k%2?.35:-.35);if(k%8==0){m.tuba(t,c[0]+12,.75,.2*g);tambor(t,.32*g)}if(k%8==3||k%8==6)tambor(t,.18*g,78);if(k%16==0)m.pad(t,[c[1],c[2],c[3],c[4]],Math.min(b*16.5,t1-t+.5),.042*g,.3)}};
const F2=[[41,57,60,65],[38,57,62,65],[46,58,62,65],[36,55,60,64]],T=[77,81,84,81,86,84,81,77,82,81,77,74,76,79,84,79];
const tema=(t0,t1,g=1,b=.4)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=F2[(k>>2)%4];if(k%4==0)m.pad(t,[c[1],c[2],c[3]],Math.min(b*4.3,t1-t+.4),.04*g,.4);m.caja(t,T[k%16],.115*g,1.7);if(k%2==0)m.punteo(t,c[1+(k>>1)%3]-12,.05*g,.2)}};
m.grave(0,2.9,.2,38);tambor(.02,.5,48);tambor(1.2,.55,45);guerra(2.95,14.5,.7);m.grave(14.6,2.7,.2,36);[15.4,15.9,16.3,16.6,16.85].forEach((t,i)=>tambor(t,.2+.06*i,55));
m.pad(17.3,[53,57,60,65],1.6,.045,.3);[77,81,84].forEach((n,i)=>m.caja(17.8+i*.25,n,.12,1.6));m.pad(18.8,[50,57,62,65],3.4,.04,.5);guerra(22.3,26.8,.95,.19);m.grave(26.9,5,.22,36);m.pad(28.4,[38,45,50,53],2.2,.06,.5);for(let i=0;i<9;i++)tambor(30.4+i*.17,.14+.04*i,58);tambor(31.95,.65,42);m.grave(31.9,1.2,.3,33);
[35.44,36.48,37.16].forEach((t,i)=>tambor(t,.34+.08*i,50));for(let i=0;i<7;i++)tambor(33+i*.35,.13,44);
tema(39.9,49.6,.8,.46);m.pad(49.7,[46,58,62,65],1.9,.05,.4);[74,77,82].forEach((n,i)=>m.caja(49.9+i*.45,n,.11,1.8));guerra(51.45,53.1,1.05,.17);tema(53.25,57.5,.95,.36);[65,69,72,77].forEach((n,i)=>m.caja(57.0+i*.1,n,.12,1.3));guerra(57.6,61.2,1);m.pad(61.4,[53,57,60,65],2.9,.04,.5);[81,77,72].forEach((n,i)=>m.caja(63.2+i*.3,n,.12,1.8));
for(let k=0;64.35+k*.2<71.4;k++){const t=64.35+k*.2,c=F2[(k>>3)%4];if(k%4==0)m.tuba(t,c[0]+(k%8?7:0),.2,.15);else[1,2,3].forEach(i=>m.punteo(t,c[i],.06,(i-2)*.4));if(k%2==0)m.caja(t,T[(k>>1)%16],.1,.9)}
tema(71.55,73.4,.6,.46);m.pad(73.5,[50,53,57,62],3.2,.045,.5);m.caja(74.7,69,.09,2);m.caja(75.6,68,.09,2);m.grave(76.7,5.2,.26,34);m.pad(78.75,[38,44,50,53],3.1,.07,.4);tambor(78.8,.7,40);
const fuegoS=(t0,d,g=.1)=>{let a=0;f.put(t0,d,x=>{const r=Math.random()*2-1;a+=.06*(r-a);return(a*3+(Math.random()<.0012?r*2.2:0))*Math.min(1,x*3,(d-x)*3)},g)};
const llama=(t,d=.7,g=.4)=>{let a=0;f.put(t,d,x=>{const r=Math.random()*2-1;a+=(.05+.3*Math.sin(PI*x/d))*(r-a);return a*2*Math.sin(PI*x/d)},g)};
// la respiración de la cueva: aire grave que entra y sale
const resp=(t,d=1.3,g=.4)=>{let a=0,b=0;f.put(t,d,x=>{const r=Math.random()*2-1;const e=Math.sin(PI*x/d);a+=(.012+.02*e)*(r-a);b+=.2*(a-b);return b*11*e*e},g)};
fuegoS(0,2.9,.3);fuegoS(3,11,.15);f.ding(5.4,57,.12);f.ding(6.1,57,.09);f.tic(5.8,.08);f.tic(6.5,.08);f.golpe(8.05,.14);f.fus(9.3,.5,.14);f.golpe(11.8,.14);f.crujido(13.05,.25);f.crujido(13.3,.15);llama(15.1,1.8,.4);f.fus(17.7,.35,.2);f.golpe(22.6,.35);f.ding(22.62,67,.12);f.fus(23.5,.6,.25);f.pasos(24.3,2.5,.16,.2);fuegoS(24.3,8.4,.2);
[26.9,28.3,29.7].forEach((t,i)=>resp(t,1.35,.5+.1*i));f.pasos(27,1.3,.45,.08);let z=0;f.put(30.4,2.2,x=>{const r=Math.random()*2-1;z+=.12*(r-z);return z*3*Math.sin(PI*x/2.2)},.4);llama(31.95,1.2,.6);f.crujido(32.2,.3);
f.pop(38.95,.14);f.ding(40.1,84,.07);[42.7,43.0,43.3,43.6].forEach(t=>f.tic(t,.05,3000));const pio=(t,n=3,g=.05)=>{for(let i=0;i<n;i++){let p=0;f.put(t+i*.13,.1,x=>{p+=(900+260*Math.sin(x*50+i))/44100;return Math.sin(2*PI*p)*Math.sin(PI*x/.1)},g)}};pio(45.8,3);pio(47.1,3);llama(48.2,1,.16);
[50,50.5,51].forEach((t,i)=>f.ding(t,72-i*2,.05));f.pasos(51.5,1.6,.2,.2);[51.7,52.2,52.7].forEach(t=>f.crujido(t,.1));f.ding(53.65,67,.1);f.golpe(55.08,.35);f.ding(55.1,62,.14);llama(56.75,.6,.25);f.pop(57.2,.25);
fuegoS(57.6,3,.18);[58.2,58.5,58.9,59.3].forEach(t=>f.golpe(t,.12));f.golpe(60.4,.2);llama(61.35,.6,.15);fuegoS(63.2,8.2,.12);f.fus(63.35,.4,.15);f.pop(64.4,.15);for(let i=0;i<9;i++)f.tic(66+i*.17,.06,3300);llama(67.85,1.0,.45);f.pop(67.9,.2);for(let i=0;i<10;i++)f.tic(69+i*.22,.04,3300);
f.viento(71.6,2,.08);f.crujido(73.6,.06);fuegoS(74.6,2.1,.1);[76.8,78.3,79.8].forEach((t,i)=>resp(t,1.45,.6+.12*i));f.crujido(78.8,.3);
m.guardar('fuego2/mus.wav');f.guardar('fuego2/fx.wav');
