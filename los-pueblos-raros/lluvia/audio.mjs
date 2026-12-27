import{banda}from'../motor/son.mjs';const D=JSON.parse(await(await import('fs')).promises.readFile('lluvia/dur.json')).dur,m=banda(D),f=banda(D),PI=Math.PI;
// vals cojo y simpático en do mayor para los chistes; la misma melodía, lenta y sola, para la noche; entera y alegre cuando sale el agua
const C=[[36,52,55,60],[33,52,57,60],[41,53,57,60],[43,53,55,59]],T=[76,79,84,83,79,76,77,81,84,81,77,74,76,74,71,74,79,77];
const vals=(t0,t1,g=1,b=.3,mel=1)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[Math.floor(k/6)%4],r=k%3;if(r==0)m.tuba(t,c[0]+(k%6?7:0),.24,.17*g);else[1,2,3].forEach(i=>m.punteo(t,c[i],.06*g,(i-2)*.4));if(mel&&(k%3!=1)){m.caja(t,T[(k-(k%3)+(k%3?1:0))/1.5%18|0],.1*g,1)}}};
const lento=(t0,t1,g=1,b=.62)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>2)%4];if(k%4==0)m.pad(t,[c[1],c[2],c[3]],Math.min(b*4.4,t1-t+.6),.04*g,.7);m.piano(t,T[k%18]-12,.13*g,2.4);if(k%4==0)m.piano(t,c[0]+12,.1*g,3)}};
const fiesta=(t0,t1,g=1,b=.2)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=C[(k>>3)%4];if(k%4==0){m.tuba(t,c[0]+(k%8?7:0),.2,.2*g);m.kick(t,.3*g)}if(k%4==2){m.clap(t,.12*g);[1,2,3].forEach(i=>m.punteo(t,c[i]+12,.08*g,(i-2)*.4))}if(k%2==0)m.caja(t,T[(k>>1)%18],.13*g,1);if(k%8==0)m.pad(t,[c[1],c[2],c[3]],b*8.4,.045*g,.12)}};
vals(0,3.6,.9);vals(4.1,13.1,1);m.punteo(13.4,48,.14,0);m.punteo(13.7,55,.12,.2);vals(15.4,17.3,.9);lento(17.45,24.9,.95,.52);vals(26.9,41.8,1.05,.25);lento(42.3,51.9,.85);
m.pad(52.2,[45,52,57,60],3.6,.045,1);m.piano(52.4,57,.1,3);m.piano(53.9,60,.1,3);m.pad(57.9,[41,53,57,60,65],1.6,.05,.5);[72,77,81,84].forEach((n,i)=>m.caja(58.0+i*.18,n,.12,1.8));
fiesta(59.2,65.1,1.05);lento(65.3,69.1,.9,.45);[0,1].forEach(i=>[79,84].forEach((n,j)=>m.caja([66.35,68.35][i]+j*.12,n,.13,1.4)));fiesta(69.2,71.5,1);lento(71.7,74.4,1,.45);
[74.95,76.45,77.9].forEach((t,i)=>m.punteo(t,[60,62,64][i],.16,0));m.pad(79.1,[55,59,62,65],1.9,.035,.4);m.pad(81.1,[48,55,60,64,67],1.6,.055,.3);[72,76,79,84,88].forEach((n,i)=>m.caja(81.1+i*.09,n,.13,1.8));vals(82.3,D-.9,1.0,.27);m.tuba(D-.8,36,.5,.22);m.caja(D-.8,84,.14,1);
// efectos
const trueno=(t,g=.5)=>{let a=0;f.put(t,1.6,x=>{const r=Math.random()*2-1;a+=.045*(r-a);return a*7*Math.exp(-x*2.3)*(1+.6*Math.sin(x*31))*Math.min(1,x*40)},g)};
const gota=(t,g=.2,k=900)=>f.put(t,.13,x=>Math.sin(2*PI*(k*x+k*3.4*x*x))*Math.exp(-x*30),g);
const cua=(t,g=.2)=>{let a=0,ph=0;f.put(t,.2,x=>{ph+=(310-280*x)/44100;const w=2*(ph%1)-1;a+=.38*(w-a);return a*(.65+.35*Math.sin(2*PI*62*x))*Math.sin(PI*Math.min(1,x/.2))**.6},g)};
const miau=(t,g=.12)=>{let ph=0;f.put(t,.5,x=>{const u=x/.5;ph+=(520+260*Math.sin(PI*u))/44100;return(Math.sin(2*PI*ph)+.5*Math.sin(4*PI*ph)+.25*Math.sin(6*PI*ph))*Math.sin(PI*u)*.6},g)};
const burb=(t,d,g=.1)=>{for(let q=0;q<d;q+=.11+.09*Math.random())gota(t+q,g*(.5+.5*Math.random()),380+300*Math.random())};
f.pop(1.82,.2);f.pop(3.75,.3);trueno(3.78,.2);f.lluvia(3.95,2.0,.09);f.lluvia(6.05,2.15,.07);f.golpe(6.2,.08);f.lluvia(8.25,2.1,.07);burb(8.5,1.7,.09);f.lluvia(10.4,4.9,.09);trueno(12.3,.6);cua(14.15,.3);cua(14.42,.24);
f.pasos(15.5,6,.28,.1);f.viento(17.4,3.6,.12);f.fus(19.8,1.2,.16);f.ding(21.9,69,.03);f.pop(24.88,.18);gota(25.78,.4,1000);
f.lluvia(26.9,3,.07);f.golpe(28.75,.18);f.ding(28.78,60,.06);f.lluvia(29.95,2.9,.085);for(let i=0;i<8;i++)f.golpe(31.55+i*.07,.11);f.golpe(32.12,.14);f.golpe(32.22,.14);f.lluvia(32.9,2.1,.07);burb(33,2,.07);gota(33.75,.16,500);f.fus(33.75,.6,.12);burb(35.1,1.5,.12);miau(35.75,.1);
f.golpe(36.8,.08);f.pop(38.95,.12);f.fus(39.8,.6,.3);f.lluvia(39.9,2.2,.16);burb(40.1,1.8,.12);gota(40.6,.15,600);gota(41.0,.15,700);
f.lluvia(42.3,10,.055);burb(42.6,7,.035);f.crujido(44,.06);f.crujido(47.2,.05);f.golpe(48.65,.1);f.lluvia(52.3,4.4,.035);f.lluvia(56.7,1.5,.03);gota(58.75,.14,1100);
f.crujido(59.3,.3);f.golpe(59.45,.4);f.lluvia(59.5,4.6,.2);f.fus(59.45,1.6,.4);f.fus(61,1.6,.25);burb(60,3.4,.12);miau(63.1,.13);f.lluvia(63.9,2.5,.075);f.pop(66.3,.25);f.fus(66.3,.4,.16);f.lluvia(67.25,1.05,.07);f.pop(68.3,.25);f.fus(68.45,.4,.16);[0,1,2,3,4,5].forEach(i=>f.pop(69.55+i*.2,.17,440+i*60));
[71.65,71.8,71.95].forEach((t,i)=>f.ding(t,[88,91,95][i],.05));[74.9,76.4,77.85].forEach(t=>f.fus(t,.25,.06));miau(81.5,.09);
f.lluvia(82.25,D-82.4,.11);trueno(85.2,.75);[86.1,86.42,86.74].forEach(t=>gota(t,.18,700));cua(86.35,.2);cua(86.7,.2);cua(87.3,.26);cua(87.75,.3);cua(88.0,.24);
m.guardar('lluvia/mus.wav');f.guardar('lluvia/fx.wav');
