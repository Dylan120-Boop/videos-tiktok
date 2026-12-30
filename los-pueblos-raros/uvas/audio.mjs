import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,cua,sello,chispas,bla,fin}=abre('uvas');
// fiesta en la mayor; al parar el reloj la fiesta gira sin salida; al romperse el hechizo, la misma melodía vuelve lenta
const up=(X,n)=>X.map(c=>c.map(v=>v+n)),tu=(X,n)=>X.map(v=>v&&v+n);
const J=[[45,57,61,64],[42,57,61,66],[38,57,62,66],[40,56,59,64]],T=[76,0,81,80,81,83,85,0,78,0,81,80,78,76,73,0],P=[81,0,0,80,0,81,85,0,78,0,0,76,0,73,76,0],Jm=[[42,57,61,66],[38,57,62,66],[45,57,61,64],[40,56,59,64]];
const pi=en('y este ano'),pa=en('el reloj se',1),her=en('entonces mi'),yo=en('yo tengo'),lat=en('abrio la lata'),tac=en('tac'),sol=en('y salio el'),ab=en('abuela y tu'),fr=en('en el frasco'),ah=en('ah');
salta(J,T,0,en('doce campanadas')-.05,{b:.28,g:1.05});salta(J,T,en('doce campanadas'),en('el panadero pidio')-.05,{b:.27,g:.95});salta(up(J,2),tu(T,2),en('el panadero pidio'),en('solo mi abuela')-.1,{b:.27,g:.95});
tierna(J,P,en('solo mi abuela'),en('por si acaso',1)-.05,{b:.42,g:.95});tierna(J,[0,0,81,0,0,0,85,0],en('mi abuela guarda'),pi-.1,{b:.4,g:.95});
salta(J,T,pi,en('y se cumplio')-.1,{b:.26,g:1.1});m.pad(en('y se cumplio'),[45,57,61,64,69],1.3,.06,.05);
[0,.3,.6].forEach((q,i)=>m.tuba(pa+.45+q,[45,43,41][i],.3,.2));m.pad(pa+.3,[41,53,56,60],2.8,.05,.3);
const b1=en('bailamos una');salta(up(J,1),tu(T,1),b1,en('bailamos dos')-.02,{b:.27});salta(up(J,1),tu(T,1),en('bailamos dos'),en('bailamos lo que')-.02,{b:.24});salta(up(J,1),tu(T,1),en('bailamos lo que'),en('y seguia')-.05,{b:.34,g:.8});tensa(Jm,en('y seguia'),her-.1,{b:.4,g:.8});
tierna(Jm,[0,0,78,0,0,0,76,0],her,en('hacia falta')-.1,{b:.52,g:.95});tensa(Jm,en('hacia falta'),en('y mi abuela dijo')-.1,{b:.3,g:.85});
m.pad(yo,[45,57,61,64,69],1.6,.07,.1);chispas(yo,[81,85,88],.06);tierna(J,P,lat,en('le dio una a')-.1,{b:.5,g:1.05});tierna(Jm,P,en('le dio una a'),en('que llegue')-.05,{b:.46,g:1.1});m.pad(en('que llegue'),[40,56,59,62,64],tac-en('que llegue')-.1,.06,.3);
m.pad(sol-.1,[45,57,61,64,69],1.8,.08,.25);salta(J,T,sol+.1,ab-.2,{b:.3,g:1.05});tierna(Jm,P,ab,en('que el otro')-.05,{b:.54,g:1.0});tierna(J,P,en('que el otro'),fr-.1,{b:.5,g:1.2});tierna(J,[0,0,85,0,0,0,81,0],fr,ah-.25,{b:.5,g:.9});
salta(J,T,ah,D-1.3,{b:.29,g:.95});m.kick(D-1.05,.4);m.tuba(D-1.05,45,.5,.26);m.caja(D-1.05,93,.1,1);
// efectos
const coh=(t,g=.16)=>{f.fus(t-.35,.35,g*.7);f.golpe(t,g);for(let i=0;i<7;i++)f.tic(t+.06+i*.05+.02*(i%2),g*.35,2600+i*300)};const camp=(t,g=.16)=>{f.ding(t,62,g);f.ding(t+.01,74,g*.4)};
[.5,1.5,2.5].forEach(t=>coh(t,.12));f.boing(en('al pie de')+.2,.14);[0,.32,.64].forEach(q=>camp(en('doce campanadas')+q));[0,1,2,3,4,5].forEach(i=>f.pop(en('doce uvas')+i*.12,.09,300+i*40));chispas(en('doce deseos'),[88,93,97],.05);for(let i=0;i<9;i++)f.pop(en('pero hay que')+i*.12,.08,260+30*(i%4));
f.boing(en('ganar peso')+.2,.22);f.ding(en('queria decir')+.5,100,.1);f.ding(en('queria decir')+.7,103,.1);f.golpe(en('le llego')+.1,.5);f.ding(en('de plata'),96,.15);chispas(en('yo pedi'),[88,92],.05);f.pop(en('me llego un perro')+.2,.2);f.boing(en('caliente'),.2);f.fus(en('mas cabeza')-.2,.9,.2);f.crujido(en('ya no le'),.18);f.boing(en('sombrero'),.18);
f.pop(en('la ultima')+.3,.12);[0,.12,.25].forEach(q=>f.crujido(en('las bolsas')+q,.12));[0,.1,.2,.32].forEach(q=>f.tic(en('los botones')+q,.12,1700));f.golpe(en('la lata de',1),.2);f.ding(en('la lata de',1)+.05,79,.08);f.crujido(en('llena de'),.14);
[0,.3,.6].forEach(q=>camp(en('en punto')+q));[.2,1.1,2].forEach(q=>coh(en('el alcalde pidio su')+q,.12));sello(en('nunca'),.4);f.crujido(pa,.45);f.golpe(pa+.3,.5);f.fus(en('los cohetes se'),.7,.16,0);f.pasos(b1,6,.27,.09);f.pasos(en('bailamos dos'),6,.24,.09);f.pasos(en('bailamos lo que'),6,.34,.08);f.viento(en('y seguia'),1.6,.08);
f.pop(her+.4,.1);for(let i=0;i<4;i++)f.tic(en('nadie supo')+i*.35,.08,1200);f.latido(en('pero nadie tenia'),.25);f.golpe(en('nos las habiamos'),.2);f.crujido(lat+.2,.3);f.ding(lat+.35,81,.09);f.crujido(en('debajo de los'),.12);f.ding(en('habia un frasco'),91,.12);for(let i=0;i<8;i++)f.tic(en('una uva por')+i*.13,.09,1500+i*110);f.ding(en('setenta anos'),88,.1);
for(let i=0;i<5;i++)f.pop(en('le dio una a')+i*.28,.09,380);f.latido(en('cerramos los'),.35);f.latido(en('que llegue'),.4);
f.golpe(tac,.55);f.tic(tac,.4,900);f.tic(tac+.5,.25,1100);f.tic(tac+1,.22,900);for(let i=0;i<5;i++)coh(en('los cohetes cayeron')+.1+i*.25,.13);chispas(sol,[81,85,88,93],.06,.14);f.fus(en('cumplio'),.3,.12);chispas(en('cumplio')+.2,[88,93,97],.06);
chispas(en('que el otro'),[81,85,88,93],.05,.15);f.ding(fr+.3,93,.08);f.crujido(en('mi abuela cerro')+.2,.16);f.golpe(en('la tapa'),.22);f.pop(ah+.5,.12);sello(en('pidio tener dos'),.3);f.pop(en('eso le dieron')+.2,.2);[0,.2].forEach(q=>f.boing(en('dos dedos',2)+q,.18));cua(en('en la frente')+.1);
fin();
