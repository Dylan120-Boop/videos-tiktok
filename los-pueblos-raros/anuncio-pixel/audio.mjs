import{banda}from'../motor/son.mjs';const D=28.8,m=banda(D),f=banda(D);
// cueca de juguete: contenta al abrir, se vacía cuando don Beto desaparece y vuelve entera con el video
const C=[[43,59,62,67],[48,60,64,67],[50,60,66,69],[43,59,62,67]],b=.42,M=[79,83,86,83,84,88,84,79,81,78,81,84,83,79,74,null];
const paso=(t0,t1,g=1,r=0)=>{for(let k=0;t0+k*b*2<t1;k++){const t=t0+k*b*2,c=C[(k>>1)%4];m.tuba(t,c[0]+(k%2?7:0),.22,.2*g);[1,2,3].forEach(i=>m.punteo(t+b,c[i],.09*g,(i-2)*.4));const n=M[k%16];if(n){m.caja(t,n,.095*g,.9);m.caja(t+b,n-3,.045*g,.7)}if(r){m.kick(t,.24);m.hat(t+b,.06);m.hat(t+b*1.5,.03)}}};
paso(.1,2.7,.9);m.pad(2.75,[40,55,59,64],4.5,.045,.5);[4.4,5.24,6.08].forEach((t,i)=>{m.tuba(t,40-i,.22,.15);m.punteo(t+.42,64-i,.1)});
[7.28,7.7,8.12].forEach((t,i)=>{m.tuba(t,43+i*2,.2,.17);m.punteo(t+.21,67+i,.1)});m.pad(9.75,[50,57,62,66],2.0,.05,.5);[69,71,74,78,81].forEach((n,i)=>m.caja(10.6+i*.21,n,.09,1));
paso(11.74,17.0,1,1);[17.3,18.14,18.98].forEach((t,i)=>{m.tuba(t,45-i*2,.25,.17);m.punteo(t+.42,64-i*2,.1)});paso(21.26,27.6,1,1);m.caja(28.0,91,.12,.8);[43,59,67,71].forEach(n=>m.piano(27.95,n,.13,.85));
f.ding(.02,79,.1);f.fus(2.75,1.0,.22,0);f.put(2.85,1.0,x=>Math.sin(6.283*(700-430*x)*x)*Math.sin(Math.PI*x),.07);[4.75,5.5,6.2].forEach(t=>f.ding(t,88,.03));f.pasos(7.3,6,.16,.15);f.susto(8.3,.12,.9);f.golpe(8.95,.35);f.boing(8.98,.16);
for(let i=0;i<6;i++)f.tic(9.85+i*.12,.09,1900+(i%3)*250);f.ding(10.75,91,.12);[11.72,12.52,13.24].forEach((t,i)=>{f.fus(t-.12,.28,.3);f.pop(t+.02,.32,340+i*90)});f.fuego(13.35,1.2,.1);
f.fus(14.5,.35,.3);f.ding(15.72,86,.12);const aplauso=(t,d,g=.05)=>{for(let q=0;q<d;q+=.035)f.clap(t+q+.012*(f.rnd()+1),g*(.6+.4*f.rnd()))};aplauso(15.75,1.35,.055);
f.fus(18.0,1.7,.16,0);f.pop(20.05,.22,520);f.put(20.2,.5,x=>Math.sin(6.283*(620-560*x)*x)*Math.exp(-x*2),.08);f.golpe(20.72,.5);f.golpe(20.97,.22);f.fus(21.05,.35,.3);f.golpe(21.3,.4);f.fus(22.88,.25,.18);f.pop(25.34,.35,380);f.ding(26.3,86,.14);
m.guardar('anuncio-pixel/mus.wav');f.guardar('anuncio-pixel/fx.wav');
