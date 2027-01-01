import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,bla,chispas,fin}=abre('ahorita');
// do mayor con paso de fila que espera; la señora trae la misma melodía en la menor, y "ahorita" la devuelve a mayor
const A=[[48,60,64,67],[45,60,64,69],[41,60,65,69],[43,59,62,67]],T=[76,0,79,0,84,0,79,76,77,0,81,0,79,74,71,0],P=[84,0,88,0,91,0,88,84,89,0,86,0,83,0,79,0];
const B=[[45,57,60,64],[41,57,60,65],[48,55,60,64],[40,56,59,64]],L=[76,0,0,79,0,0,84,0,83,0,79,0,76,0,0,0];
const e=(p,n)=>en(p,n)-.05;
salta(A,T,0,e('yo soy dante'),{b:.3});salta(A,T,e('yo soy dante'),e('mi mama dice'),{b:.33,g:.95});salta(A,T,e('mi mama dice'),e('asi que un'),{b:.36,g:.8,mel:0});
salta(A,P,e('asi que un'),e('y la fila avanzaba'),{b:.26,g:1.05});tensa(A,e('y la fila avanzaba'),e('hasta que quedo'),{b:.17,g:1});
m.pad(en('hasta que quedo'),[57,60,64],3.2,.05,.3);tierna(B,L,e('una senora de'),e('y mire a mi'),{b:.58,g:.95});
tierna(B,[0,0,0,0],e('y mire a mi'),e('y yo grite'),{b:.62,g:.95,mel:0});tensa(B,e('y yo grite'),e('el me miro'),{b:.2,g:.85});
m.pad(en('el me miro'),[53,57,60,65],3,.05,.3);tierna(A,P,e('y sonrio'),e('desde entonces'),{b:.46,g:1.15});
salta(A,T,e('desde entonces'),e('ah la fila'),{b:.3,g:1});salta(A,T,e('ah la fila'),D-.9,{b:.33,g:.9});
m.caja(D-.8,79,.1,1);m.caja(D-.65,83,.1,1);m.caja(D-.5,84,.12,1.2);m.tuba(D-.5,48,.4,.2);
// efectos
f.pop(en('ahorita')-.05,.2,420);f.ding(en('ahorita'),88,.09);[.3,.6].forEach(q=>f.pop(en('se te hace')+q,.2,340+q*200));
f.pop(en('ahorita',2),.13,420);f.coc?.(en('platos'),.25);for(let i=0;i<7;i++)f.tic(en('ahi estan')+.1+i*.22,.3,300);
f.pop(en('ahorita',3),.13,420);f.golpe(en('trajo silla'),.4);f.crujido(en('trajo silla')+.1,.2);for(let i=0;i<4;i++)f.pop(en('treinta examenes')+i*.11,.12,500+i*60);
[0,.28,.75,1.03].forEach((q,i)=>f.ding(en('treinta',2)+.25+q,i%2?84:88,.14));for(let i=0;i<8;i++)f.pop(en('treinta',2)+i*.17,.08,350+i%3*80);
f.pasos(en('pero la fila'),9,.24,.1);for(let i=0;i<4;i++)f.pop(en('la gotera')+i*.18,.11,900);f.crujido(en('la radio'),.25);f.boing(en('la radio')+.3,.1);f.boing(en('la bici sin')+.1,.16);f.fus(en('una carta'),.3,.12);
f.fus(en('trescientas'),1.2,.2);f.golpe(en('trescientas'),.3);f.pop(en('ahorita',4),.2,420);f.ding(en('ahorita',4),88,.1);for(let i=0;i<2;i++)f.fus(en('mi mama dice')+.3+i*.8,.5,.07);f.golpe(en('flojo'),.25);
f.golpe(en('asi que un')+.1,.25);chispas(en('sorpresa'),[84,88,91],.07);f.golpe(en('tape la')+.22,.5);f.pop(en('tape la')+.3,.2);f.ding(en('tape la')+.35,91,.09);
[0,.14,.28,.42,.56].forEach((q,i)=>m.caja(en('arregle la')+.25+q,[84,88,91,88,96][i],.12,1));f.tic(en('le puse la')+.33,.4,500);chispas(en('rueda',2),[84,88,91,96],.07);f.ding(en('bici',2),96,.1);f.ding(en('bici',2)+.12,96,.1);
f.pasos(en('y la fila avanzaba'),9,.13,.15);['cien','cincuenta','diez'].forEach((w,i)=>{f.golpe(en(w),.4);f.ding(en(w),84-i*5,.11)});
f.latido(en('hasta que quedo')+.3,.5);f.latido(en('hasta que quedo')+1.2,.55);f.latido(en('al fondo')+.2,.6);for(let t=en('una senora de');t<en('ya me toca');t+=.28)f.tic(t,.13,1400);
f.ding(en('once'),69,.09);chispas(en('ya me toca'),[76,72,69],.06,.16);f.latido(en('y mire a mi')+.3,.6);f.latido(en('el no era')+.3,.6);f.fus(en('se puso su')+.2,.6,.12);f.golpe(en('despacito')+.35,.2);
f.golpe(en('abuelo',3),.35);f.latido(en('me prometiste')+.4,.6);f.latido(en('el me miro')+.3,.55);f.latido(en('la miro a')+.3,.6);chispas(en('y sonrio')+.2,[79,84,88],.07,.09);
f.pop(en('ahorita',5),.25,420);chispas(en('ahorita',5),[84,88,91,96],.09,.07);f.golpe(en('ahorita',5),.25);f.fus(en('suspiro'),.9,.2);f.pop(en('saco mas')+.05,.22,300);f.boing(en('saco mas')+.1,.1);f.golpe(en('y se sento')+.2,.3);
f.fus(en('desde entonces'),.3,.12);['un cuento','un barco','un dragon'].forEach((w,i)=>{f.pop(en(w),.2,360+i*90);f.ding(en(w)+.05,84+i*4,.08)});f.pop(en('ahorita',6),.22,420);chispas(en('ahorita',6),[84,88,91,96],.08,.07);
f.golpe(en('quinientas'),.35);f.ding(en('quinientas'),91,.12);f.pasos(en('ah la fila')+.4,10,.2,.12);for(let i=0;i<5;i++)f.tic(en('son sus')+i*.2,.28,300);f.boing(en('la primera ya')+.1,.13);f.boing(en('barba'),.17);
fin();
