import{banda}from'../motor/son.mjs';const D=40.2,m=banda(D),f=banda(D);
// misterio juguetón en la menor: punteo y tuba; de noche queda solo la caja, y al final vuelve en mayor
const C=[[33,57,60,64],[38,57,62,65],[40,56,59,64],[33,57,60,64]],E=[[36,60,64,67],[41,60,65,69],[43,59,62,67],[36,60,64,67]],b=.48;
const M=[69,null,72,71,69,null,65,64,62,64,65,68,69,null,64,null],N=[76,79,84,79,81,77,84,81,79,74,83,79,84,null,79,null];
const paso=(t0,t1,A,L,g=1,k0=0)=>{for(let k=k0;t0+(k-k0)*b*2<t1;k++){const t=t0+(k-k0)*b*2,c=A[(k>>1)%4];m.tuba(t,c[0]+(k%2?7:0),.24,.2*g);[1,2,3].forEach(i=>m.punteo(t+b,c[i],.085*g,(i-2)*.4));const n=L[k%16];if(n)m.caja(t,n,.1*g,1.1);m.tic(t+b*.5,.03*g,1800);m.tic(t+b*1.5,.03*g,1500)}};
paso(0,14.8,C,M,1);paso(15.1,19.8,E,N,.8);m.grave(19.9,4.8,.16,49);m.pad(19.9,[45,57,60,64],2.6,.04,.5);m.pad(22.3,[44,56,59,62],2.7,.045,.4);
[25,26,27,28,29,30,31,32].forEach((t,i)=>m.caja(t,[69,72,76,72,69,65,69,76][i],.12,1.8,i%2?.3:-.3));m.pad(25,[45,57,60,64],3.2,.035,.8);m.pad(28,[41,53,57,60],3,.04,.8);m.pad(30.8,[36,60,64,67],2.2,.04,.6);
m.grave(33,3.3,.2,44);for(let i=0;i<9;i++)m.caja(34.3+i*.22,60+i*2+(i%2)*3,.07+.008*i,1,i%2?.4:-.4);m.pad(36.3,[48,60,64,67],1.2,.05,.1);paso(37.17,38.9,E,N,1.1);[60,64,67,72,76].forEach((n,i)=>m.caja(39.05+i*.07,n+12,.15,1.3));m.pad(38.9,[48,60,64,67],1.3,.06,.2);
const onda=(t,k=0,g=.13)=>{f.put(t,.7,x=>Math.sin(6.283*(190+k*30+130*x)*x)*Math.sin(Math.PI*Math.min(1,x/.7))*Math.exp(-x*2.2),g);f.ding(t+.05,76+k*3,g*.5)};
[.15,1.2,2.25].forEach((t,i)=>onda(t,i));onda(3.36,3,.2);f.boing(3.4,.14);f.fus(3.35,.5,.25);f.fus(4.6,.35,.15);[0,.3,.6].forEach((d,i)=>f.ding(5.75+d,79,.12/(i+1)));[0,.32,.6].forEach((d,i)=>onda(7.65+d,1-i,.14));f.pop(8.35,.2);f.pasos(9,2,.25,.12);
onda(11.3,0);f.pop(11.85,.35,240);f.hervir(11.9,1,.08);[13.2,13.7,14.2,14.7].forEach(t=>f.ding(t,91,.05));f.fus(12.8,.3,.12);f.ding(17.2,96,.14);f.ding(17.28,100,.1);[18.1,18.9].forEach(t=>f.put(t,.7,x=>Math.sin(6.283*(70+18*Math.sin(x*4.5))*x)*Math.sin(Math.PI*x/.7)*(.6+.4*Math.sin(x*170)),.18));f.boing(18.8,.07);
f.golpe(20.05,.35);f.crujido(20.15,.15);f.susto(23.85,.13,1);f.fus(23.7,.3,.2);f.viento(25,7,.22);f.pasos(25.1,4,.24,.18);onda(26.45,2,.16);onda(26.95,3,.13);for(let t=28;t<32;t+=.9){f.tic(t,.03,4200);f.tic(t+.1,.03,4200)}[0,.28].forEach((d,i)=>f.ding(31.25+d,79,.1/(i+1)));f.viento(32.8,1.6,.35);f.pop(33.5,.12,520);f.pop(33.95,.08,520);
f.fus(34.25,2.1,.5);[34.4,34.8,35.15,35.45,35.7,35.9].forEach((t,i)=>onda(t,i,.09));f.ding(36.32,84,.2);f.boing(37.25,.12);f.pop(37.75,.25);[37.4,37.82,38.24,38.66].forEach(t=>f.golpe(t,.1));f.pop(38.55,.2,300);[0,.05,.1,.15].forEach((d,i)=>f.ding(39.05+d,84+i*4,.09));
m.guardar('eco/mus.wav');f.guardar('eco/fx.wav');
