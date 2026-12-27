import{banda}from'../motor/son.mjs';const D=90,m=banda(D),f=banda(D);
// misterio: caja de música en la menor, reloj y zumbido
const C=[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]],mel=[76,72,69,72,77,72,69,65,74,69,65,69,71,68,64,68];
const bar=3.2;for(let k=0;k*bar<84;k++){const t=k*bar;const off=t>50&&t<57.5;const c=C[k%4];m.pad(t,c.map((n,i)=>i?n:n),bar+.8,off?.02:.035,.8);if(!off&&t+bar<85)for(let i=0;i<4;i++){if((k%2&&i==3)||(t<2))continue;m.caja(t+i*.8,mel[(k%4)*4+i]+(k%8>3&&i==1?12:0),.12,2.2,i%2?.3:-.2)}if(t>38)m.bajo(t,c[0]-12,bar*.9,.12)}
for(let t=0;t<51;t+=.8)m.tic(t,.045,t%1.6<.1?1900:1500);
m.grave(44,8,.1);m.grave(52.5,14,.2,43);m.grave(78,11,.22,41);for(let t=52.6;t<63;t+=.95)m.latido(t,.35);for(let t=80;t<88;t+=.8)m.latido(t,.35);
f.golpe(1.4,.4);f.fus(4.1,.5,.2);f.ding(5.2,88,.1);f.susto(8.25,.22,1);[9.9,10.3,10.8].forEach(t=>f.golpe(t,.35));f.fus(12.3,.5,.12);f.lluvia(14.0,3.1,.05);f.pop(16.2,.15,300);f.pop(17.4,.2);f.ding(19.5,86,.1);f.boing(23.3,.12);f.fus(28,.8,.16);f.fus(30.6,.5,.14);
for(let i=0;i<7;i++){f.caja(32.53+i*.17,72+i*2,.12,.6);f.pop(34.5+i*.14,.2,300+i*40)}f.fus(35.2,.5,.3);f.viento(36,2.4,.25);f.ding(38.55,81,.14);f.fus(39.7,.6,.25);f.ding(40.25,69,.14);f.fus(41.2,.3,.12);f.fus(43.5,.35,.2);f.viento(44.9,1.6,.25);
f.fus(47.5,.35,.2);f.fus(49.5,.25,.2);f.fus(50.55,.15,.22);f.susto(51.5,.28,1);f.pasos(52.6,5,.45,.22);f.susto(55.25,.22,1.4);f.susto(57,.38,1.3);f.golpe(59.9,.3);f.fus(61.1,.4,.2);f.fus(62.8,.4,.14);f.pasos(64.2,4,.3,.16);f.ding(67.2,79,.12);f.ding(69.6,74,.12);f.pasos(70.7,5,.3,.16);f.grave(73.3,1.3,.25,55);f.fus(74.7,.4,.14);f.fus(79.9,.5,.3,0);f.golpe(81.6,.35);f.golpe(82.1,.4);f.susto(83.4,.22,1.6);
for(let i=0;i<7;i++)f.golpe(86.35+i*.27,.22+i*.03);f.fus(85.5,1.6,.2,0);f.pop(89,.12,900);f.pop(89.57,.16,700);
m.guardar('espejos/mus.wav');f.guardar('espejos/fx.wav');
