import{banda}from'../motor/son.mjs';const D=30.8,m=banda(D),f=banda(D);
// contrabajo caminante y chasquidos: aire de barbería vieja, en re menor que termina en fa mayor
const W=[[38,41,45,48],[43,46,50,46],[41,45,48,50],[45,49,52,49]],b=.4,M=[74,null,77,null,81,79,77,null,74,72,74,null,69,null,72,73];
const swing=(t0,t1,g=1,r=0)=>{for(let k=0;t0+k*b<t1;k++){const t=t0+k*b,c=W[(k>>2)%4];m.tuba(t,c[k%4],.26,.19*g);if(k%2){m.clap(t,.06*g);[12,15].forEach((q,i)=>m.punteo(t,c[0]+q+12,.06*g,i-.5))}const n=M[k%16];if(n)m.caja(t+(k%4==3?b*.33:0),n,.075*g,.7);if(r){m.hat(t,.04);m.hat(t+b*.66,.03);if(!(k%4))m.kick(t,.24)}}};
swing(.05,3.7,.9);[3.95,4.35,4.75,5.15].forEach((t,i)=>{m.tuba(t,38+[0,7,0,7][i],.2,.2);m.kick(t,.14)});for(let k=0;k<9;k++)m.punteo(5.68+k*.2,62+[0,3,7,3][k%4],.08);
swing(7.5,9.7,.7);[9.8,10.2].forEach(t=>m.tuba(t,43,.2,.15));[65,69,72,77,81].forEach((n,i)=>m.caja(11.4+i*.13,n,.09,1.1));swing(11.95,18.9,.95,1);
m.pad(19.05,[50,57,62,65],1.15,.045,.4);m.caja(20.25,89,.12,1.6);m.pad(20.3,[53,57,60,65],2.1,.05,.4);swing(22.5,25.6,.8);swing(25.85,29.6,1,1);[41,53,57,60,65].forEach(n=>m.piano(29.95,n,.13,.8));m.caja(29.98,89,.1,.7);
const tijera=(t,n=6,g=.07)=>{for(let i=0;i<n;i++){f.tic(t+i*.12,g,3200+(i%2)*700);f.tic(t+i*.12+.045,g*.7,2500)}};const crece=(t,g=.2)=>{f.put(t,.45,x=>Math.sin(6.283*(190+620*x)*x)*Math.sin(Math.PI*x/.45),g*.5);f.fus(t,.4,g)};
f.golpe(.02,.25);f.crujido(.04,.2);crece(1.3);crece(2.8,.26);[4.6,5.05,5.4].forEach((t,i)=>crece(t,.15+i*.03));f.golpe(5.66,.3);for(let i=0;i<9;i++)f.crujido(5.75+i*.19,.07);f.pasos(5.8,8,.22,.1);
f.pop(7.5,.16,420);crece(8.78);crece(9.24,.22);f.lluvia(9.74,1.6,.09);f.boing(10.28,.15);f.put(10.9,.16,x=>Math.sin(6.283*(980+500*x)*x)*Math.exp(-x*16),.12);f.ding(12.55,86,.12);tijera(11.7,9,.05);
tijera(14.3,8,.09);f.fus(15.22,.3,.3);f.pop(15.34,.26,380);f.ding(15.72,88,.12);[16.9,17.58,18.22].forEach((t,i)=>{crece(t,.14);tijera(t+.18,3,.09);f.pop(t+.28,.24,340+i*90)});
f.fus(20.2,.35,.2);f.ding(20.52,96,.16);f.ding(20.64,91,.08);f.pop(23.4,.16,460);f.ding(25.0,93,.12);f.fus(25.72,.2,.18);f.pop(25.86,.3,380);tijera(26.4,5,.04);f.pop(28.62,.3,420);f.ding(28.76,86,.1);
m.guardar('anuncio-barberia/mus.wav');f.guardar('anuncio-barberia/fx.wav');
