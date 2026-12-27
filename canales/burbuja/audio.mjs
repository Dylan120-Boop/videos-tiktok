import{banda}from'../motor/son.mjs';const D=35.4,m=banda(D),f=banda(D);
// cumbia alegre en sol, corte seco cuando cae la gota y remate con fanfarria
const b=.31,C=[[43,59,62,67],[40,59,64,67],[36,60,64,67],[38,57,62,66]],M=[79,83,86,83,81,79,76,79,84,83,81,79,78,81,86,85];
const cumbia=(t0,t1,g=1)=>{for(let k=0;t0+k*b<t1-.05;k++){const t=t0+k*b,c=C[(k>>3)%4];if(k%4==0)m.kick(t,.38*g);if(k%2==0)m.tuba(t,c[0]+(k%4?7:0),.24,.17*g);if(k%2){[1,2,3].forEach(i=>m.punteo(t,c[i],.07*g,(i-2)*.4));m.tic(t,.05*g,1500)}m.hat(t,.05*g);m.hat(t+b/2,.03*g);if(k%2==0)m.caja(t,M[(k>>1)%16],.085*g,.9);if(k%8==6)m.caja(t+b/2,M[(k>>1)%16]+2,.06*g,.7)}};
cumbia(0,20.2);m.grave(20.25,2.3,.16,44);for(let i=0;i<5;i++)m.latido(20.4+i*.4,.2);
[67,71,74,79,83].forEach((n,i)=>m.caja(22.72+i*.07,n,.13,1.8));m.pad(22.75,[43,59,62,67],1.9,.05,.1);cumbia(22.8,29.1,1.15);
m.pad(29.9,[43,59,62,67],1.2,.05,.1);cumbia(29.92,34.1,1.1);[79,83,86,91].forEach((n,i)=>m.caja(34.1+i*.08,n,.13,1.3));m.pad(34.1,[43,59,62,67],1.3,.06,.05);
f.ding(2.25,88,.12);[3.5,3.9,4.3].forEach(t=>f.pop(t+.42,.3,300));for(let i=0;i<9;i++)f.tic(4.8+i*.07,.12,2600+i*90);f.crujido(6.35,.2);f.boing(7.0,.2);for(let i=0;i<4;i++)f.pop(7.05+i*.07,.2,420);
[7.8,10.84,13.8].forEach(t=>{f.put(t,.95,x=>(Math.random()-.5)*Math.abs(Math.sin(x*15))*.5,.22);f.pop(t+.25,.12,700);f.pop(t+.6,.12,880)});f.boing(9.8,.18);f.crujido(8.95,.18);f.fus(11.85,.6,.2);[12.4,12.7,13.0,13.3].forEach((t,i)=>f.pop(t,.16,500+i*110));f.ding(15.4,91,.1);f.crujido(16.6,.12);f.crujido(17.9,.12);
f.fus(21.46,.9,.16,0);f.pop(22.36,.5,220);f.golpe(22.38,.25);f.fus(22.6,.25,.3);for(let i=0;i<8;i++)f.pop(24.8+i*.36,.09,600+(i%3)*150);f.put(24.7,2.9,x=>(Math.random()-.5)*Math.abs(Math.sin(x*11))*.5,.13);
f.crujido(28.9,.35);f.fus(29.0,.4,.35);f.golpe(29.38,.6);f.pop(29.95,.3,400);f.ding(30.1,91,.18);f.ding(33.2,95,.16);f.pop(33.2,.3,500);
m.guardar('burbuja/mus.wav');f.guardar('burbuja/fx.wav');
