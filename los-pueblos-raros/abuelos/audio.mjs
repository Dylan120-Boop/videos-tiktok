import{abre}from'../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,cua,sello,chispas,bla,fin}=abre('abuelos');
// sol mayor. La melodía de los domingos sube dos notas con Nico y baja dos con el abuelo; al final suenan las dos juntas
const G=[[43,59,62,67],[40,59,64,67],[36,60,64,67],[38,57,62,66]],Gm=[[40,55,59,64],[36,55,60,64],[43,55,59,62],[38,54,57,62]];
const T=[79,0,83,81,79,78,76,0,79,0,81,83,81,79,74,0],P=[74,0,76,0,79,0,78,0,76,0,0,74,0,0,71,0],Q=[83,0,81,0,79,0,81,0,83,0,86,0,83,0,79,0],B=[83,0,81,0,79,0,76,0,74,0,0,71,0,0,67,0];
const an=en('antes mi'),es=en('un dia fue'),yo=en('y yo le'),el=en('el no se'),do_=en('dos centimetros mas',1),no=en('esa noche'),br=en('bajando'),da=en('me los estaba'),de=en('deje de'),to=en('y tocaron'),ri=en('y mi abuelo se rio'),ab=en('abajo de todo'),asi=en('asi que me'),ra=en('y me hizo'),pas=en('pasaron los'),man=en('y mi abuelo cabe'),hoy=en('hoy tambien'),des=en('desde aqui'),ah=en('ah');
salta(G,T,0,en('el abuelo de')-.05,{b:.3,g:.95});salta(G,T,en('el abuelo de'),an-.1,{b:.28,g:.9});salta(G,Q,an,en('ahora me')-.05,{b:.27,g:1.05});tierna(Gm,[0,0,79,0,0,0,76,0],en('ahora me'),es-.1,{b:.5});
salta(G,T,es,en('todos se rieron')-.05,{b:.32,g:.8,mel:0});salta(G,T,en('todos se rieron'),yo-.05,{b:.27,g:.95});tensa(Gm,yo,el-.1,{b:.5,g:.7});
tierna(G,P,el,do_-.1,{b:.5,g:1.0});m.pad(do_,[43,59,62,67,71],1.4,.06,.05);tierna(G,Q,do_+.1,no-.2,{b:.42,g:1.1});
tierna(Gm,[0],no,en('mis rayas')-.05,{b:.6,g:.75,mel:0});[67,69,71,74,76,79].forEach((n,i)=>m.piano(en('mis rayas')+i*.28,n+12,.09,1.4));tensa(Gm,en('y al otro'),br-.05,{b:.34,g:.8});[88,86,83,79,76,71].forEach((n,i)=>m.piano(br+i*.2,n,.09,1.6));m.pad(br,[40,52,55,59],1.8,.05,.2);
tierna(Gm,Q,en('yo dos centimetros'),en('el dos centimetros')-.05,{b:.5,g:.9});tierna(Gm,B,en('el dos centimetros'),en('mi abuelo no se')-.1,{b:.5,g:.95});m.pad(en('mi abuelo no se'),[36,55,60,64],2.2,.05,.4);tierna(Gm,P,da,de-.1,{b:.55,g:1.25});m.pad(da,[43,59,62,67,71],2.4,.07,.2);
salta(Gm,T,de,to-.15,{b:.3,g:.75});tierna(Gm,[0,0,76,0,0,0,74,0],to+.6,ri-.1,{b:.56,g:.9});tierna(G,P,ri,ab-.05,{b:.42,g:1.05});m.pad(ab,[36,55,60,64,67],2.4,.06,.4);tierna(G,Q,en('a mi tambien'),asi-.1,{b:.5,g:1.2});
tierna(G,P,asi,en('y encima')-.05,{b:.42,g:1.1});tierna(G,Q,en('y encima'),ra-.05,{b:.38,g:1.15});m.pad(ra,[38,57,62,66,69],1.5,.07,.2);tierna(G,Q,pas-.4,man-.1,{b:.46,g:1.15});m.pad(man,[40,55,59,64,67],2.2,.06,.3);tierna(Gm,[0,0,83,0,0,0,79,0],man+.2,hoy-.1,{b:.6,g:.9});
salta(G,Q,hoy,en('ves bien')-.1,{b:.3,g:1.05});m.pad(en('ves bien'),[43,59,62,67],2.4,.05,.4);tierna(G,P,des,ah-.3,{b:.5,g:1.3});tierna(up(G,0),Q,des,ah-.3,{b:.5,g:.7});m.pad(des,[43,59,62,67,71],3,.08,.4);
function up(X,n){return X.map(c=>c.map(v=>v+n))}
salta(G,T,ah,D-1.3,{b:.29,g:.95});m.kick(D-1.05,.4);m.tuba(D-1.05,43,.5,.26);m.caja(D-1.05,91,.1,1);
// efectos
[0,1,2,3].forEach(i=>f.fus(en('se hacen')+i*.45,.2,.14,0));[0,1,2,3,4].forEach(i=>f.pop(en('cada ano')+i*.2,.14,520-i*70));f.crujido(en('ya duerme'),.12);f.ding(en('estaba feliz'),93,.1);f.pasos(en('y el cartero'),6,.26,.09);f.pop(en('en el bolsillo'),.14,500);f.ding(en('ella le dice'),96,.07);
[0,.45,.9,1.35].forEach(q=>m.kick(en('para ver el')+q-.3,.25));f.fus(en('ahora me')+.1,.4,.14,0);f.pasos(es+.2,6,.2,.08);
for(let j=0;j<3;j++)for(let i=0;i<5;i++)f.put(en('todos se rieron')+.1+i*.2+j*.05,.12,x=>{const p=[260,330,210][j]*(1.1-i*.03);return(Math.sin(2*Math.PI*p*x)+.4*Math.sin(4*Math.PI*p*x))*Math.sin(Math.PI*x/.12)},.05);f.golpe(en('le ofrecieron')+.5,.2);f.latido(en('ya no vengas'),.4);
f.crujido(en('me puse contra'),.12);const raya=(t,g=.12)=>{for(let i=0;i<9;i++)f.tic(t+i*.045,g*(.6+.4*(i%2)),1900+40*i)};raya(en('hizo una raya'));sello(do_,.3);chispas(do_+.1,[79,83,86,91],.06);chispas(en('se puso tan'),[83,86,91],.05);
f.viento(no,1.8,.05);f.crujido(en('y mire la'),.12);for(let i=0;i<6;i++)f.tic(en('mis rayas')+i*.28,.09,1300+i*180);for(let i=0;i<6;i++)f.tic(br+i*.2,.11,2200-i*220);f.golpe(br,.3);f.fus(en('yo dos centimetros'),.35,.14);f.fus(en('el dos centimetros'),.35,.14,0);for(let i=0;i<5;i++)f.tic(en('todos los domingos',2)+i*.2,.08,1500);f.latido(da-.3,.45);
f.golpe(de+.3,.18);[0,.25,.5].forEach(q=>f.golpe(en('me puse tres')+.4+q,.2));[0,.22,.44].forEach(q=>f.golpe(to+.25+q,.28));f.latido(en('no quiero que'),.35);f.crujido(en('me mostro'),.18);raya(ab+.3,.07);chispas(en('a mi tambien'),[79,83,86,91],.05,.14);
f.pasos(asi,3,.3,.09);f.crujido(en('el se subio'),.18);[0,.2,.4].forEach(q=>f.golpe(en('y encima')+.3+q,.16));raya(ra+.2,.13);f.ding(ra+.7,91,.14);[0,.5,1].forEach((q,i)=>f.fus(pas+q,.25,.12));f.golpe(en('hoy no alcanzo')+.9,.45);f.boing(en('hoy no alcanzo')+1,.12);
[0,.55,1.1,1.65].forEach(q=>m.kick(hoy+q,.3));f.pop(en('lo subi'),.14,480);chispas(des,[79,83,86,91],.06,.16);chispas(en('todo lo que hice'),[83,86,91,95],.06,.14);
f.ding(ah+.3,88,.1);sello(en('sigue igual'),.3);cua(en('nunca le dio')+.6);f.pop(en('un caramelo'),.16);f.fus(en('bajo un'),.25,.14,0);f.tic(en('bajo un')+.2,.2,2200);
for(let i=0;i<4;i++)f.put(en('ambulancia')-.4+i*.3,.28,x=>Math.sin(2*Math.PI*(i%2?587:784)*x)*Math.sin(Math.PI*x/.28)**.4,.06);
fin();
