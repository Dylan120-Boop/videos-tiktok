import{banda}from'../motor/son.mjs';const D=28.2,m=banda(D),f=banda(D);
// polquita en sol que termina en la dominante, para que al repetirse el video resuelva sola
const C=[[43,59,62,67],[48,60,64,67],[50,60,66,69],[43,59,62,67]],b=.44,M=[79,83,86,83,84,88,84,79,81,78,81,84,83,79,74,null];
const paso=(t0,t1,g=1,r=0,mel=1)=>{for(let k=0;t0+k*b*2<t1;k++){const t=t0+k*b*2,c=C[(k>>1)%4];m.tuba(t,c[0]+(k%2?7:0),.22,.2*g);[1,2,3].forEach(i=>m.punteo(t+b,c[i],.09*g,(i-2)*.4));const n=M[k%16];if(n&&mel){m.caja(t,n,.095*g,.9);m.caja(t+b,n-3,.045*g,.7)}if(r){m.kick(t,.2);m.hat(t+b,.05)}}};
paso(.35,3.4,.95);paso(5.95,11.3,.9,1);
for(let t=6.05;t<7.3;t+=.22){m.kick(t,.32);m.hat(t+.11,.09);m.bajo(t,43+(Math.round((t-6)/.22)%2)*7,.16,.14)}
m.pad(3.5,[43,55,59,62],.7,.04,.2);[67,71,74,79].forEach((n,i)=>m.caja(4.24+i*.06,n+12,.12,1.2));
m.pad(11.55,[40,55,59,64],2.7,.045,.4);[[14.3,64],[16.42,62],[18.6,60]].forEach(([t,n],i)=>{[0,.44,.88].forEach((d,j)=>{m.tuba(t+d,40-i*2+(j%2)*7,.2,.17);m.punteo(t+d+.22,n+j*3,.1)})});
m.grave(20.9,5.3,.14,49);m.pad(20.9,[45,57,60,64],1.7,.035,.4);m.pad(22.4,[41,57,60,65],2.1,.04,.4);m.pad(24.35,[38,57,60,66],2.1,.055,.3);for(let i=0;i<8;i++)m.tic(24.6+i*.22,.05+.008*i,1500+i*90);
const clic=(t,g=.35)=>{f.tic(t,g*.5,1700);f.golpe(t+.005,g*.5);f.tic(t+.17,g*.3,2500)};const mal=t=>{f.put(t,.22,x=>Math.sign(Math.sin(6.283*150*x))*Math.exp(-x*7),.07);f.put(t+.17,.32,x=>Math.sign(Math.sin(6.283*112*x))*Math.exp(-x*6),.07)};
f.ding(.02,79,.1);[1.9,2.07,2.24,2.41,2.58,2.75].forEach((t,i)=>{clic(t,.18);f.pop(t+.06,.12,340+i*60)});clic(4.1,.5);f.put(4.24,.5,x=>Math.sin(6.283*118*x)*Math.sin(6.283*59*x)*Math.exp(-x*3),.12);clic(5.95,.4);f.fus(7.0,.45,.15);
const aplauso=(t,d,g=.05)=>{for(let q=0;q<d;q+=.035)f.clap(t+q+.012*(f.rnd()+1),g*(.6+.4*f.rnd()))};clic(8.35,.4);aplauso(8.5,1.25,.07);[9.85,10.33,10.81,11.2].forEach(t=>clic(t,.35));aplauso(9.9,1.5,.045);f.crujido(10.2,.08);
f.fus(12.55,.5,.16);f.put(13.7,.7,x=>Math.sin(6.283*(300-120*x)*x)*Math.sin(Math.PI*x/.7),.07);clic(14.45,.55);mal(15.78);clic(17.28,.55);mal(17.94);clic(19.5,.55);mal(20.06);f.put(20.2,.5,x=>Math.sign(Math.sin(6.283*(x<.25?420:230)*x))*Math.sin(Math.PI*x/.5)*.6,.06);
f.pasos(20.85,5,.14,.14);f.ding(22.0,93,.07);f.pop(23.85,.18);f.pop(24.46,.35,240);f.susto(25.0,.13,1);f.fus(26.25,.6,.14);clic(27.05,.9);f.fus(26.9,.55,.55);f.put(27.3,.8,x=>Math.sin(6.283*(900-820*x)*x)*Math.exp(-x*3),.09);
m.guardar('boton/mus.wav');f.guardar('boton/fx.wav');
