import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,hip,cua,chispas,fin}=abre('hipo');
// en do mayor: la misma melodía suena traviesa al principio y despacio, en piano, cuando se entiende todo
const A=[[36,60,64,67],[33,57,60,64],[41,60,65,69],[43,59,62,67]],T=[79,0,76,79,81,79,76,0,77,0,81,77,79,74,71,0],T2=[79,76,79,81,79,76,77,81,79,74,76,72],Am=[[33,57,60,64],[29,57,60,65],[31,55,59,62],[28,56,59,64]];
const h1=en('hip',1);salta(A,T,0,h1-.05,{b:.34,mel:0});salta(A,T,en('y a mi'),en('a mi me da')-.1,{b:.34});salta(A,T,en('a mi me da'),en('a las ocho por')-.05,{b:.3});
tierna(A,T2,en('a las ocho por'),en('hip',4)-.05,{b:.42});m.boing(en('me fui'),.1);tensa(Am,en('me harte',1),en('entonces')-.1,{b:.17,g:1.1});
salta(A,T,en('entonces'),en('tres gotas')-.1,{b:.36,mel:0,g:.8});m.pad(en('tres gotas'),[45,57,60,64],2.6,.05,.4);m.pad(en('a las siete silencio'),[45,57],2,.03,.6);[0,.16,.32].forEach((q,i)=>m.caja(en('que paz')+q,[72,76,79][i],.1,1.6));
tierna(Am,[0,0,0,0,69,0,72,0,71,0,67,0],en('pero ese'),en('y la enfermera')-.1,{b:.5,g:.9});tierna(Am,[0,0,0,0],en('y la enfermera'),en('antes del desayuno')-.1,{b:.5,g:.8,mel:0});
[en('antes del desayuno'),en('antes del almuerzo'),en('y antes de')].forEach((t,i)=>{m.piano(t,[45,41,43][i],.2,2);m.pad(t,[[57,60,64],[57,60,65],[55,59,62]][i],1.4,.05,.2);f.ding(t,[76,77,79][i],.12);f.tic(t+.5);f.tic(t+1)});
['siete a la una','una y a las ocho','ocho en su'].forEach((p,i)=>{f.ding(en(p,i<2?2:1),[76,79,84][i],.16);m.piano(en(p,i<2?2:1),[57,60,64][i],.16,2.4)});
tierna(A,T2,en('en su mesa')+.2,en('se olvido')-.1,{b:.58,g:.95});tierna(A,[0,79,0,0],en('se olvido'),en('de mi no')-.05,{b:.6,g:.8});m.pad(en('de mi no'),[48,60,64,67,72],1.6,.06,.1);m.piano(en('de mi no'),48,.22,3);
salta(A,T,en('tire el'),en('y pense')-.05,{b:.3,g:.8,mel:0});m.pad(en('y pense'),[48,55,60,64],2.8,.05,1.2);for(let i=0;i<14;i++)m.punteo(en('y pense')+.3+i*.16,60+[0,4,7,12][i%4]+(i>7?12:0),.05+.006*i,i%2?.3:-.3);
tierna(A,T2,en('se toco')+.05,en('y yo le')-.1,{b:.5});m.pad(en('y yo le'),[43,59,62,67],1.7,.05,.3);tierna(A,T2,en('y se rio'),en('ahora cuando')-.05,{b:.44,g:1.1});
salta(A,T,en('ahora cuando'),en('ah')-.15,{b:.3,g:1.05});salta(A,T,en('ayer'),en('le debe')-.1,{b:.36,g:.9});[0,.18,.36,.72].forEach((q,i)=>m.tuba(D-1.45+q,[48,47,46,36][i],.2,.22));m.caja(D-.73,84,.13,.7);
// efectos
hip(h1,.5);[en('hambre'),en('mira')].forEach((t,i)=>hip(t-.1,.22,i?760:560));f.pop(en('piensa'),.12);f.pop(en('alguien tiene'),.12);chispas(en('hermana'),[88,91,95],.05);f.fus(en('tomas deja')-.1,.25,.14);f.ding(en('dice que')+.9,96,.08);
f.pop(en('tres veces'),.2);['siete a la una','una y a las ocho','ocho a las'].forEach((p,i)=>f.ding(en(p),[76,79,84][i],.12));for(let i=0;i<6;i++)f.fus(en('a las siete me')+.3+i*.24,.18,.07);hip(en('hip',2),.5);for(let i=0;i<7;i++)f.pop(en('hip',2)+.06+i*.035,.12,260+i*50);
f.pop(en('un penal')-.1,.1);hip(en('hip',3),.5);f.golpe(en('hip',3)+.02,.5);f.golpe(en('hip',3)+.45,.55);f.boing(en('hip',3)+.5,.18);hip(en('hip',4),.55);f.pasos(en('me fui'),12,.08,.2);f.fus(en('me fui'),.8,.16);
f.rugido(en('me harte'),.6,.12,110);[en('busque'),en('es usted'),en('es usted',2)-.35].forEach(t=>{f.golpe(t+.1,.25);f.golpe(t+.27,.25)});f.cacareo(en('gallina')+.35,.2);f.ding(en('jarabe'),90,.1);[0,1,2].forEach(i=>f.pop(en('tres gotas')+.32+i*.28,.2,300+i*70));f.fus(en('sentir'),.7,.1,0);
[en('a las ocho silencio'),en('a las siete silencio')].forEach(t=>{for(let i=0;i<4;i++)f.tic(t+i*.45,.14)});f.pasos(en('pero ese'),5,.5,.09);f.pasos(en('fui sin'),3,.4,.08);f.crujido(en('ganas'),.14);f.pop(en('acuerda'),.14,260);f.pop(en('joven me'),.12);f.pop(en('gas y la'),.12,300);f.fus(en('en su mesa'),.5,.05);chispas(en('papelito'),[84,88,91],.06);
f.fus(en('tire el')+.1,.4,.2);f.golpe(en('jarabe me'),.4);f.crujido(en('jarabe me'),.3);f.crujido(en('silla y'),.12);f.grave(en('y pense')+.4,2.2,.1,60);hip(en('hip',5),.6,480);chispas(en('hip',5)+.15,[84,88,91,96],.07);[0,.55].forEach(q=>f.latido(en('se toco')+q,.35));f.pop(en('quien'),.12);chispas(en('y se rio')+.2,[88,91,96],.05);
hip(en('hipo sonrio'),.45);f.pasos(en('y corro'),10,.1,.16);hip(en('hipo por'),.5,380);f.pop(en('hipo por')+.3,.2,240);chispas(en('lloro'),[91,96,100,103],.05,.07);f.pop(en('era la'),.12);f.golpe(en('le debe'),.35);f.pasos(en('meses')+.0,8,.1,.12);
fin();
