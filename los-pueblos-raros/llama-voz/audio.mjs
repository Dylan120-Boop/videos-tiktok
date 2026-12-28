import{banda}from'../motor/son.mjs';const D=JSON.parse(await(await import('fs')).promises.readFile('llama/dur.json' )).dur,m=banda(D),f=banda(D),PI=Math.PI;
// tonada andina propia en la menor pentatónica: alegre para las elecciones, solemne y torcida para el alcalde, lenta en la puerta de la abuela
const C=[[45,57,60,64],[41,53,57,60],[43,55,59,62],[40,52,55,59]],T=[76,79,81,79,76,74,72,74,76,72,69,72,74,76,74,72,69,67];
const huayno=(t0,t1,g=1,b=.34)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>2)%4];m.tuba(t,c[0]+(k%2?7:0),.2,.17*g);m.kick(t,.16*g);[1,2,3].forEach(i=>{m.punteo(t+b*.5,c[i],.06*g,(i-2)*.4);m.punteo(t+b*.75,c[i],.05*g,(i-2)*.4)});m.caja(t,T[k%18],.11*g,1);if(k%2==0)m.caja(t+b*.5,T[(k+1)%18],.07*g,.8);if(k%4==2)m.clap(t+b*.5,.07*g)}};
const pomposo=(t0,t1,g=1,b=.42)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>2)%4];m.tuba(t,c[0]-(k%2?5:0),.3,.24*g);if(k%2)[1,2,3].forEach(i=>m.punteo(t,c[i]-12,.07*g,(i-2)*.4));if(k%4==0)m.pad(t,[c[1],c[2],c[3]],b*4,.035*g,.2)}};
const lento=(t0,t1,g=1,b=.62)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>2)%4];if(k%4==0){m.pad(t,[c[1],c[2],c[3]],Math.min(b*4.4,t1-t+.6),.042*g,.7);m.piano(t,c[0],.1*g,3)}m.piano(t,T[k%18]-12,.12*g,2.4);if(k%2)m.punteo(t+b*.5,c[1+(k%3)],.045*g,.3)}};
const fin=(t,g=1)=>[57,64,69,72,76].forEach((n,i)=>m.caja(t+i*.07,n+12,.11*g,1.6));
pomposo(0,3.3,.9,.4);fin(5.95,.8);huayno(5.1,6.7,1);[[6.8,8.6],[9.45,11.5],[12.3,14.05]].forEach(([a,b])=>pomposo(a,b,.85,.3));m.punteo(15.2,57,.1,0);m.punteo(16,60,.1,0);huayno(16.9,28.7,1.05);pomposo(28.8,37.6,1.05,.4);
lento(41.4,54.9,.95);m.pad(55.3,[57,60,64,69],1.7,.05,.4);m.pad(57.04,[53,57,60,65,69],2.0,.06,.4);[72,76,81,84].forEach((n,i)=>m.caja(57.1+i*.16,n,.12,2));
m.pad(58.2,[45,52,57,60],3.6,.05,.7);m.piano(58.4,57,.11,3);m.piano(59.4,55,.1,3);m.piano(60.4,52,.11,3);lento(61.8,69.9,.85,.68);fin(70.3,.7);huayno(71.35,77.9,.95,.36);huayno(80.7,81.9,.5,.34);huayno(82.2,D-1.2,1,.32);m.tuba(D-1.0,33,.5,.24);m.caja(D-1.0,81,.14,1.2);
// efectos
const chomp=(t,g=.16)=>f.put(t,.09,x=>(Math.random()*2-1)*Math.exp(-x*48)*(.6+.4*Math.sin(x*900)),g);const masca=(t,n=4,g=.14)=>{for(let i=0;i<n;i++)chomp(t+i*.2,g)};
const mmm=(t,d=.4,g=.12,a=210)=>{let ph=0;f.put(t,d,x=>{const u=x/d;ph+=(a+45*Math.sin(PI*u))/44100;return(Math.sin(2*PI*ph)+.45*Math.sin(4*PI*ph)+.2*Math.sin(6*PI*ph))*Math.sin(PI*u)*(1+.2*Math.sin(x*60))*.6},g)};
const sello=t=>{f.golpe(t+.12,.5);f.pop(t+.1,.14,180)};const vivas=(t,d,g=.035)=>{for(let i=0;i<d*9;i++)f.clap(t+Math.random()*d,g*(.6+Math.random()))};
const gota=(t,g=.2,k=900)=>f.put(t,.13,x=>Math.sin(2*PI*(k*x+k*3.4*x*x))*Math.exp(-x*30),g);
f.pop(1.1,.18);sello(3.4);vivas(5.1,1.6);mmm(6.25,.35,.14);masca(5.4,4,.09);
f.crujido(8.2,.3);f.pop(8.7,.2,300);gota(8.72,.3,500);sello(8.66);f.fus(10.5,.25,.1);sello(11.52);gota(13.2,.12,700);sello(14.1);masca(15,8,.13);mmm(16.2,.35,.12);
f.pop(16.88,.2);vivas(16.95,2.1,.045);f.ding(18.2,81,.08);f.fus(19.5,.2,.1);masca(20.05,5,.2);masca(21,11,.17);f.tic(21.9,.05);
masca(23.5,3,.1);f.fus(24.05,.35,.12);f.pop(24.46,.35,260);f.fus(24.46,.18,.35);f.golpe(24.66,.14);gota(24.68,.3,400);vivas(25.9,2.8,.045);[26.0,26.9,27.8].forEach(t=>mmm(t,.3,.1,240));
f.pasos(28.9,3,.22,.1);f.crujido(29.9,.08);f.fus(31,1.7,.13);[33.38,33.83].forEach(t=>f.pop(t,.22));f.fus(35,1.3,.1);f.ding(35.3,96,.03);f.golpe(37.8,.22);
f.viento(40,1.5,.12);f.boing(40.4,.06);masca(40.4,4,.08);f.fus(42.2,.4,.08);f.crujido(46,.05);masca(49.5,3,.07);mmm(50.55,.3,.07);f.pop(57.0,.12);
f.viento(58.2,3.4,.11);f.pasos(58.4,5,.36,.1);f.crujido(62,.06);f.tic(65,.02);gota(67.8,.14,900);gota(68.1,.1,1000);f.crujido(68.8,.16);f.fus(69.2,.35,.16);f.pop(69.75,.14);mmm(70.75,.35,.1);
masca(72,5,.08);[73.6,73.95,74.3].forEach(t=>f.fus(t,.2,.07));f.tic(75.4,.06,3000);f.pop(77.9,.1);mmm(78.75,.3,.08);f.fus(78.9,.25,.08);masca(82.0,9,.2);mmm(D-1.0,.45,.17,190);
m.guardar('llama-voz/mus.wav');f.guardar('llama-voz/fx.wav');
