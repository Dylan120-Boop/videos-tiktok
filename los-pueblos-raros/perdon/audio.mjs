import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,sello,chispas,fin}=abre('perdon');
// en fa mayor: la melodía traviesa de la cadena vuelve despacio, en piano, cuando Dante devuelve el perdón
const A=[[41,57,60,65],[38,57,62,65],[34,58,62,65],[36,55,60,64]],T=[77,0,81,84,82,81,77,0,79,0,82,79,76,79,72,0],T2=[77,81,84,82,81,77,79,82,81,77,76,72],Bm=[[38,57,62,65],[34,58,62,65],[31,55,58,62],[33,57,61,64]];
salta(A,T,0,en('el que duerme')-.05,{b:.33});m.pad(en('el que duerme'),[50,57,62],1.0,.05,.2);m.tuba(en('amanece'),38,.6,.2);m.tuba(en('peleado'),37,.8,.2);salta(A,T,en('hasta con su'),en('yo soy dante')-.05,{b:.33,mel:0,g:.8});
salta(A,T,en('yo soy dante'),en('perdon por el cero')-.05,{b:.33});salta(A,T,en('perdon por el cero'),en('corri')-.05,{b:.36,mel:0,g:.8});salta(A,T,en('corri'),en('que pan')-.05,{b:.28,g:1.05});m.tic?.(en('que pan')+.7,.12);salta(A,T,en('ninguno'),en('usted tampoco')-.05,{b:.31});
[0,.2,.4,.75].forEach((q,i)=>m.tuba(en('usted tampoco')+.25+q,[48,47,46,41][i],.22,.2));salta(A,T,en('el alcalde trajo'),en('y se lo dio a mi')-.05,{b:.34,mel:0,g:.9});tierna(Bm,[0,0,0,0],en('y se lo dio a mi'),en('ese sabado',2)-.1,{b:.5,g:.8,mel:0});
tierna(Bm,[77,0,76,0,74,0,69,0,70,0,74,0,72,0,69,0],en('ese sabado',2),en('faltaban cinco')-.3,{b:.52,g:.95});
tensa(Bm,en('faltaban cinco'),en('dante perdon')-.08,{b:.17,g:1.05});m.pad(en('dante perdon'),[50,57,62,65],2.2,.045,.4);m.pad(en('tarde no'),[46,58,62,65],2.2,.045,.3);
tierna(A,[0,0,0,0],en('si llegue'),en('ahora el perdon')-.2,{b:.54,g:.9,mel:0});tensa(Bm,en('ahora el perdon'),en('entonces se')-.1,{b:.24,g:.6});
m.pad(en('entonces se'),[46,58,62,65],2.2,.05,.4);m.piano(en('entonces se'),46,.16,3);m.pad(en('perdon papa'),[48,55,60,64],2.0,.05,.4);tierna(A,T2,en('yo te escuche'),en('y se hizo de')-.05,{b:.56,g:1});
m.pad(en('y se hizo de'),[48,55,60,64,67],en('partio')-en('y se hizo de')+.2,.06,.6);for(let i=0;i<12;i++)m.punteo(en('partio')-1.5+i*.12,60+[0,4,7,12][i%4]+(i>5?12:0),.04+.007*i,i%2?.3:-.3);
m.pad(en('partio'),[41,57,60,65,69],1.8,.06,.05);m.piano(en('partio'),41,.22,3);salta(A,T,en('al otro dia'),en('hoy le toca')-.05,{b:.3,g:1.1});m.pad(en('hoy le toca'),[41,57,60],.9,.04,.2);
m.caja(D-.85,77,.1,1);m.caja(D-.7,81,.1,1);m.caja(D-.55,84,.12,1.2);m.tuba(D-.55,41,.4,.2);
// efectos
const pasa=t=>{f.fus(t,.3,.16);f.ding(t+.38,89,.12)};
chispas(en('perdon')-.05,[84,89,93,96],.07);f.pop(en('uno para')+.05,.16);pasa(en('tienes que')-.1);f.boing(en('antes de que')+.1,.08);[en('amanece'),en('peleado')].forEach(t=>f.golpe(t,.3));f.pop(en('perro')+.1,.14,260);
f.fus(en('yo soy dante'),.3,.1);pasa(en('y el lunes')+.65);f.golpe(en('cero'),.35);chispas(en('la nota'),[88,93],.06);f.pop(en('no por eso'),.14,240);f.pasos(en('corri'),8,.11,.18);f.pop(en('que pan'),.18,300);f.fus(en('toma')-.05,.25,.22);f.pasos(en('toma')+.35,4,.1,.15);
pasa(en('rulo se lo')+.5);f.crujido(en('robado'),.14);pasa(en('el panadero a')+.4);for(let i=0;i<5;i++)f.coc(en('perdon el pan')+.18+i*.35,.3);f.golpe(en('jueves'),.35);pasa(en('mi abuela a mi')+.35);f.pop(en('sombrero')-.1,.22,420);f.boing(en('sombrero')+.1,.12);pasa(en('y mi abuelo al')+.4);
f.golpe(en('usted tampoco')+.4,.4);f.crujido(en('cuarenta')-.1,.2);f.fus(en('cuarenta')-.1,.6,.22);pasa(en('y se lo dio a mi')+.45);
f.tic(en('yo apague')+.55,.35);f.pop(en('yo apague')+.55,.15,180);f.crujido(en('cerre la')+.1,.18);f.golpe(en('cerre la')+.55,.55);f.golpe(en('tres meses'),.3);
f.pasos(en('faltaban cinco'),20,.17,.15);for(let i=0;i<5;i++)f.tic(en('faltaban cinco')+i*.6,.16);[0,1,2].forEach(i=>f.ding(en('a las doce')+i*.42,72,.14));
[0,.28,.75,1.03].forEach(q=>f.golpe(en('toque y')+.1+q,.6));f.fus(en('y saco del')+.3,.3,.08);chispas(en('la vela'),[84,88,91],.05);
[0,.5,1,1.5,2,2.5].forEach(q=>f.latido(en('ahora el perdon')+q*1.05,.3));for(let i=0;i<6;i++)f.tic(en('faltaba un')+i*.4,.18);f.viento?.(en('la calle estaba'),1.6,.08);f.fus(en('entonces se')+.25,.4,.08);
[.25,.53,1.1,1.38].forEach(q=>f.golpe(en('yo te escuche')+q,.42));f.crujido(en('yo no lo'),.12);f.grave(en('y se hizo de'),1.6,.14,60);
f.golpe(en('partio'),.5);chispas(en('partio'),[84,89,93,96,101],.09,.06);[en('dos',2),en('cuatro'),en('ocho')].forEach((t,i)=>{f.pop(t,.2,300+i*120);f.ding(t,[84,89,93][i],.12)});chispas(en('ahora hay'),[89,93,96,101],.07);f.boing(en('pagina tres'),.1);f.pop(en('perro',2)+.55,.18,340);
fin();
