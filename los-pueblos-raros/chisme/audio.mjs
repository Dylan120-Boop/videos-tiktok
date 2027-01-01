import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,bla,chispas,fin}=abre('chisme');
// sol mayor saltarín para el chisme; con Rulo borrado baja a mi menor y vuelve a mayor cuando suena la tercera voz
const A=[[43,59,62,67],[40,59,64,67],[48,60,64,67],[50,57,62,66]],T=[79,0,78,79,0,74,0,71,72,0,76,0,74,0,69,0],P=[83,0,86,0,88,86,83,0,84,0,81,0,79,0,0,0];
const B=[[40,55,59,64],[48,55,60,64],[43,55,59,62],[47,54,59,63]],L=[71,0,0,76,0,0,79,0,78,0,74,0,71,0,0,0];
const e=(p,n)=>en(p,n)-.05;
salta(A,T,0,e('yo soy dante'),{b:.32});salta(A,P,e('yo soy dante'),e('y un lunes'),{b:.3,g:1});salta(A,T,e('y un lunes'),e('y otro mas'),{b:.38,g:.8,mel:0});
tensa(B,e('y otro mas'),e('tres',3),{b:.22,g:.8});m.pad(en('tres',3),[52,59,64],3.2,.05,.3);
tierna(B,L,e('y al otro dia'),e('y me acorde'),{b:.58,g:.95});m.pad(en('y me acorde'),[55,59,62,67],2,.06,.3);tensa(A,e('sali corriendo'),e('faltaba uno'),{b:.19,g:1});
tierna(B,[0,0,0,0],e('faltaba uno'),e('entonces oi'),{b:.6,g:.9,mel:0});tierna(B,L,e('entonces oi'),e('y la segunda vez'),{b:.64,g:.8});
m.pad(en('y la segunda vez'),[48,55,60,64],2.4,.05,.3);m.pad(en('soy tu mejor',2),[50,57,62,66],1.7,.06,.3);
salta(A,P,e('tres',4),e('y ahi estaba'),{b:.28,g:1.2});tierna(A,P,e('y ahi estaba'),e('ah dicen que'),{b:.44,g:1.15});salta(A,T,e('ah dicen que'),D-.9,{b:.33,g:.9});
m.caja(D-.8,74,.1,1);m.caja(D-.65,78,.1,1);m.caja(D-.5,79,.12,1.2);m.tuba(D-.5,43,.4,.2);
// efectos
const cuchi=(t,d)=>{for(let i=0;i*.11<d;i++)f.tic(t+i*.11,.07+.05*(i%3==0),2200+i%4*260)};
cuchi(.2,1.5);[.35,.8,1.25].forEach((q,i)=>f.pop(q,.18,420+i*120));f.golpe(en('se vuelve'),.3);chispas(en('verdad'),[79,83,86,91],.06,.08);
cuchi(en('dijeron que el'),1);f.pop(en('dijeron que el')+.7,.16,380);[['uno',1],['dos',1],['tres',2]].forEach(([w,n],i)=>{f.pop(en(w,n),.2,400+i*120);f.ding(en(w,n)+.03,79+i*4,.09)});
f.fus(en('y se le cayo')+.35,.4,.18);f.golpe(en('y se le cayo')+.8,.3);f.boing(en('y se le cayo')+.85,.13);cuchi(en('dijeron que la'),1);f.pop(en('dijeron que la')+.6,.16,380);
chispas(en('amanecio de'),[86,90,93],.08,.07);f.boing(en('y sin novio'),.13);cuchi(en('dijeron que mi'),1);f.boing(en('hablo'),.1);f.pop(en('hablo')+.1,.18,520);f.golpe(en('pidio su propio')+.3,.25);f.boing(en('pidio su propio')+.35,.1);
f.ding(en('yo soy dante'),86,.08);f.golpe(en('rulo no'),.3);f.pop(en('era un chiste')+.1,.2,420);f.pop(en('pero otro lo')+.15,.2,540);cuchi(en('pero otro lo'),1);f.golpe(en('tres',3),.5);f.fus(en('tres',3)+.05,.9,.28);chispas(en('tres',3)+.1,[74,71,67,62],.09,.07);
f.pasos(en('y al otro dia'),7,.26,.12);f.tic(en('en la foto')+.1,.5,1800);f.fus(en('en la foto')+.1,.25,.14);f.golpe(en('salio un'),.25);for(let i=0;i<3;i++)f.golpe(en('en el recreo')+.1+i*1.3,.18);
f.latido(en('solo sentia')+.2,.5);f.latido(en('solo sentia')+1.15,.5);for(let i=0;i<5;i++)f.tic(en('hasta que en')+.1+i*.25,.2,700);f.crujido(en('partido'),.28);f.pop(en('para quien era')+.3,.16,360);chispas(en('y me acorde'),[79,83,86,91],.08,.08);
f.pasos(en('sali corriendo'),8,.16,.2);f.golpe(en('rulo es mi'),.35);f.pop(en('uno',2),.2,420);f.ding(en('uno',2),79,.13);f.crujido(en('mi mama desde')+.1,.15);f.pop(en('dos',3),.2,540);f.ding(en('dos',3),83,.13);f.boing(en('faltaba uno'),.09);
for(let i=0;i<3;i++)f.pop(en('pero nadie')+.3+i*.2,.12,330-i*30);f.latido(en('nadie',3),.5);f.fus(en('entonces oi')+.9,1.4,.14);f.latido(en('al lado'),.55);f.latido(en('soy tu mejor',1)+.2,.5);f.latido(en('y la segunda vez')+.3,.55);f.latido(en('y la segunda vez')+1.1,.6);
f.golpe(en('tres',4),.45);f.ding(en('tres',4),86,.16);chispas(en('tres',4)+.05,[79,83,86,91,95],.07,.1);f.fus(en('con la mano')-.1,.3,.1);f.pop(en('esperando su')+.65,.16,480);chispas(en('esperando su')+.7,[86,91,95],.09,.08);
for(let i=0;i<2;i++)f.fus(en('ah dicen que')+.2+i*.9,.6,.08);cuchi(en('ya van dos'),.9);f.pop(en('ya van dos')+.1,.18,520);f.boing(en('nadie se anima')+.2,.12);
fin();
