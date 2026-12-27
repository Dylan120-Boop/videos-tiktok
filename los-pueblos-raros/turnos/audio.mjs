import{banda}from'../motor/son.mjs';const D=99.6,m=banda(D),f=banda(D);
// canción de cuna en re menor: caja de música sola, silencio en el parpadeo, y se vuelve cálida cuando habla el gigante
const C=[[38,57,62,65],[34,58,62,65],[41,57,60,65],[36,55,60,64]],W=[[41,60,65,69],[36,60,64,67],[38,62,65,69],[34,58,62,65]];
const mel=[74,69,77,76,74,70,77,74,72,69,81,77,76,72,79,76];const bar=3.4;
for(let k=0;k*bar<90;k++){const t=k*bar;if(t>50&&t<67)continue;const w=t>66,c=(w?W:C)[k%4];m.pad(t,c,bar+.9,w?.045:.03,.9);if(t<1)continue;for(let i=0;i<4;i++){if(!w&&k%2&&i==2)continue;m.caja(t+i*.85,mel[(k%4)*4+i]+(w&&i==2?12:0),w?.13:.1,2.4,i%2?.3:-.25)}if(w)m.piano(t,c[0],.16,3.2);if(t>76&&t<86)m.punteo(t+.42,c[2],.1,.3),m.punteo(t+1.7,c[3],.1,-.3)}
m.grave(5.6,4.6,.14,44);m.grave(38.3,7,.2,41);m.grave(53,14,.22,43);m.pad(59.4,[38,45,50,53],7.6,.05,.5);m.grave(91.6,8,.3,37);m.pad(94.6,[38,44,50,56],5,.05,1);
for(let t=30.2;t<38;t+=.85)m.tic(t,.05,t%1.7<.1?1900:1500);for(const t of [38.6,40.3,42.3,43.4,44.8])m.latido(t,.4);
f.ding(4.9,86,.1);f.pop(6.4,.1);f.pop(6.8,.1);f.pop(7.15,.1);f.susto(8.72,.24,1);f.pop(9.55,.12,800);f.golpe(10.1,.25);f.fus(11.7,1,.14);f.pop(13.3,.1);f.hervir(15,2.8,.08);for(let t=16.4;t<18.2;t+=.09)f.tic(t,.035,2600);f.ding(18.5,84,.1);f.fus(23.2,.6,.14);
const camp=(t,g=.3)=>[62,74,81,86].forEach((n,i)=>f.ding(t+.01*i,n,g/(1+i*.6)));camp(24.95);f.fus(26,.4,.25,0);f.golpe(26.35,.2);[28.62,29,29.25].forEach(t=>f.golpe(t,.28));camp(30.3,.1);
for(let i=0;i<5;i++)f.caja(32.47+i*.24,76+[0,3,5,7,12][i],.13,1);f.pasos(35.1,3,.25,.12);f.golpe(36.65,.2);f.grave(36.4,2,.2,58);f.rugido(39.5,2.4,.3,34);f.crujido(39.9,.25);f.crujido(40.6,.25);f.rugido(42.1,1.2,.2,32);f.viento(43.2,2,.45);
f.pasos(45.25,9,.17,.22);[46.95,47.25,47.6].forEach(t=>f.golpe(t,.16));f.pop(47.4,.15,250);f.boing(49.15,.14);f.pop(50.35,.2,600);[0,1,2,3].forEach(i=>f.caja(51.15+i*.17,[74,78,81,86][i],.12,.6));f.lluvia(52.15,.9,.12);f.pop(52.3,.14,300);f.fus(53.6,1.1,.16,0);f.golpe(54.55,.3);[55.5,55.75,56,56.25,56.5].forEach(t=>f.tic(t,.16,1500));f.fus(56.7,.6,.16);f.susto(58.82,.4,1.6);
f.rugido(59.6,3.4,.5,30);for(let i=0;i<14;i++)f.golpe(59.7+i*.21,.2+.12*Math.abs(Math.sin(i*2)));f.crujido(60.1,.4);f.crujido(61,.35);f.crujido(61.9,.3);f.fus(63.3,2,.4,0);f.latido(63.6,.5);f.latido(64.5,.5);f.latido(65.4,.5);f.fus(66.45,.7,.2,0);f.golpe(67.15,.2);f.viento(68.1,1.2,.2);f.fus(69.7,.5,.1);
f.pasos(71.9,5,.4,.14);f.pop(72.2,.1,700);f.pop(73.25,.14,700);f.boing(73.4,.08);f.pasos(74.6,3,.4,.14);f.pop(74.7,.1,700);f.fus(78.7,.4,.1);f.caja(79.15,86,.16,1.4);f.caja(79.25,93,.12,1.4);camp(80.6,.22);camp(81.9,.18);f.viento(82.8,3,.18);
[86.3,87.65,89].forEach(t=>f.golpe(t,.5));f.fus(89.5,.8,.14,0);f.golpe(92,.4);f.golpe(93.3,.4);f.viento(92.5,3,.4);f.susto(97.05,.45,2.2);f.rugido(97.1,2.3,.35,28);
m.guardar('turnos/mus.wav');f.guardar('turnos/fx.wav');
