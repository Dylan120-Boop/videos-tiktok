import{banda}from'../motor/son.mjs';const D=33.2,m=banda(D),f=banda(D);
// caja de música en la mayor: pícara con la hermana y la maestra, casi sola con la mamá, y abierta cuando brillan las uñas
const C=[[45,57,61,64],[42,57,61,66],[50,57,62,66],[52,56,59,64]],b=.38,M=[76,81,80,76,73,76,78,null,74,78,81,78,76,75,76,null];
const paso=(t0,t1,g=1,r=0)=>{for(let k=0;t0+k*b*2<t1;k++){const t=t0+k*b*2,c=C[(k>>1)%4];m.tuba(t,c[0]-(k%2?5:0),.22,.17*g);[1,2,3].forEach(i=>m.punteo(t+b,c[i],.08*g,(i-2)*.4));const n=M[k%16];if(n){m.caja(t,n,.09*g,.9);if(k%2)m.caja(t+b,n+5,.04*g,.6)}if(r){m.kick(t,.22);m.hat(t+b,.05);m.clap(t+b,.04)}}};
paso(.05,3.7,.95);paso(3.85,5.7,.75);[5.8,6.2,6.6].forEach((t,i)=>m.tuba(t,40-i,.25,.18));paso(6.98,8.4,.7);[8.55,9.0,9.45,9.9,10.35].forEach((t,i)=>{m.tuba(t,45-i,.22,.15);m.punteo(t+.22,69-i,.08)});
m.pad(10.9,[42,54,57,61],5.6,.045,.7);[[11.1,73],[12.1,69],[13.1,66],[14.0,69],[15.0,64],[15.8,61]].forEach(([t,n])=>m.piano(t,n,.1,2.2));
[69,73,76,81].forEach((n,i)=>m.caja(16.45+i*.15,n,.09,1.2));paso(17.1,18.8,.85);[[18.95,[45,57,61,64]],[20.4,[42,57,61,66]],[21.5,[50,57,62,66]],[22.7,[52,56,59,64]]].forEach(([t,c])=>{m.pad(t,c,1.5,.045,.4);m.piano(t,c[0],.13,1.6);[0,1,2,3].forEach(i=>m.caja(t+i*.24,c[i%4]+12,.07,1.2))});
m.pad(24.25,[52,59,62,68],2.2,.045,.8);[64,68,71,74,76].forEach((n,i)=>m.caja(25.2+i*.22,n+5,.07,1));m.piano(26.36,45,.2,2.4);m.pad(26.36,[57,61,64,69],1.9,.06,.25);[69,73,76,81,85,88].forEach((n,i)=>m.caja(26.38+i*.12,n,.1,1.6));
paso(28.12,31.8,1,1);[45,57,61,64,69].forEach(n=>m.piano(32.2,n,.13,.9));m.caja(32.24,93,.1,.8);
[.95,1.55,2.05,2.9].forEach((t,i)=>{f.pop(t,.2,360+i*80);f.ding(t+.02,81+[0,2,4,9][i],.09)});f.fus(3.72,.2,.15);f.susto(4.98,.09,.7);f.pop(4.86,.2,300);f.fuego(5.8,1.1,.16);
f.ding(7.82,70,.1);f.fus(7.72,.35,.18);f.pop(8.5,.15,420);f.tic(10.9,.05);f.viento(10.95,2.4,.12);f.put(15.75,.7,x=>Math.sin(6.283*(330-130*x)*x)*Math.sin(Math.PI*x/.7),.05);
f.ding(17.72,88,.12);f.fus(18.9,.4,.18);f.golpe(19.3,.22);f.fus(20.76,.55,.32);f.tic(21.3,.08,900);for(let i=0;i<4;i++)f.tic(21.5+i*.1,.07,2600);f.fus(21.95,.5,.3);f.fus(23.05,.4,.22);f.golpe(23.52,.2);f.pop(23.55,.14,520);
f.ding(26.38,93,.16);f.ding(26.55,98,.1);f.fus(26.3,.6,.22);f.ding(27.24,100,.07);f.fus(28.0,.2,.18);f.pop(28.14,.3,380);f.pop(30.97,.3,420);f.ding(31.1,85,.1);
m.guardar('anuncio-unas/mus.wav');f.guardar('anuncio-unas/fx.wav');
