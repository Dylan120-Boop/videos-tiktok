import{abre}from'../../motor/temas.mjs';const{D,en,m,f,salta,tierna,tensa,cua,sello,chispas,bla,fin}=abre('tiktok/chancla');
// sol mayor pícaro; "a la una, a las dos" son siempre las mismas dos notas; el sábado pasa a mi menor y vuelve en mayor con el abrazo
const A=[[43,59,62,67],[48,60,64,67],[40,59,64,67],[50,57,62,66]],B=[[40,55,59,64],[48,55,60,64],[45,57,60,64],[47,57,59,63]];
const T=[79,0,83,86,0,83,79,0,84,0,83,81,0,78,74,0],S=[79,0,0,83,0,86,0,0,84,0,83,0,81,0,0,0],N=[76,0,0,79,0,0,78,0,76,0,0,71,0,0,0,0],P=[86,0,88,0,91,0,88,86,83,0,86,0,81,0,79,0];
const e=en,ve=e('y en este pueblo'),vo=e('volamos'),pa=e('a la chancla de'),ac=e('y el alcalde'),ag=e('cuando su mama'),ys=e('yo soy de'),ro=e('rosada'),tr=e('y trabajo'),pq=e('porque dante'),du=e('dormida'),ba=e('dante bano'),so=e('en la sopa'),qu=e('dante quiso'),te=e('desde el techo'),en1=e('y entonces ella'),u1=e('a la una'),d1=e('a las dos'),sy=e('y salgo yo'),or=e('le pase por'),he=e('le tumbe'),pe=e('le arregle'),nd=e('pero no le'),t2=e('al otro dia'),t3=e('ni al otro'),re=e('las demas'),di=e('diez anos'),mi=e('mirenla'),pr=e('yo practicaba'),po=e('pobre florero'),cu=e('pero cuando ella'),sf=e('siempre al final'),sa=e('un sabado'),ar=e('y arriba'),nv=e('el no la vio'),es=e('ella si'),lj=e('estaba lejos'),n1=e('no dijo a la una'),n2=e('no dijo a las'),vl=e('vole como'),cr=e('cruce la'),bi=e('pase entre'),db=e('por debajo'),yd=e('y le di'),ai=e('en el aire'),fl=e('a dante le cayo'),nm=e('nada mas'),ah1=e('y ahi entendi'),dl=e('desde tan'),mt=e('con las manos'),mj=e('esa mujer'),d2=e('diez anos',2),rc=e('dante me recogio'),lp=e('me limpio'),ll=e('y me llevo'),ab=e('ella lo'),cc=e('le sono'),ds=e('y despues'),yt=e('y tu que'),qh=e('que haces'),u3=e('a la una',3),d3=e('a las dos',3),fa=e('falle'),ov=e('otra vez que'),og=e('que orgullo'),ah=e('ah la mama'),hq=e('hasta que el'),yn=e('yo no toque'),ld=e('ahi le dio');
salta(A,T,0,ac-.05,{b:.23,g:1.05});salta(A,T,ac,ys-.05,{b:.2,g:1});salta(A,T,ys,pq-.05,{b:.26,g:.95});salta(A,T,pq,en1-.1,{b:.24,g:1});tensa(B,en1,sy-.05,{b:.18,g:1});salta(A,P,sy,nd-.05,{b:.19,g:1.15});salta(A,T,nd,re-.05,{b:.25,g:.9});
salta(A,T,re,di-.1,{b:.2,g:1});tierna(B,N,di,pr-.1,{b:.5,g:1});salta(B,T,pr,cu-.1,{b:.32,g:.7,mel:0});salta(B,N,cu,sf-.05,{b:.26,g:.85});tensa(B,sf,sa-.3,{b:.28,g:.7});
salta(A,T,sa,ar-.1,{b:.28,g:.9});tensa(B,ar,es-.05,{b:.24,g:1});tensa(B,es,vl-.05,{b:.19,g:1.2});
// el vuelo
for(let k=0;vl+k*.16<yd-.05;k++){const t=vl+k*.16,q=B[(k>>3)%4];m.punteo(t,q[1+k%3],.12,(k%2?.4:-.4));if(k%2==0)m.kick(t,.34);m.hat(t+.08,.08);if(k%4==0)m.tuba(t,q[0],.3,.24);if(k%4==2)m.caja(t,[76,79,83,88][(k>>2)%4],.13,.9)}
m.pad(ai+.12,[43,59,62,67,71],2.2,.1,.05);
tierna(A,S,fl,ah1-.1,{b:.5,g:1});tierna(B,N,ah1,mj-.05,{b:.52,g:1.1});m.pad(mj,[43,59,62,67,71],2.5,.1,.2);tierna(A,S,mj,d2-.05,{b:.46,g:1.3});tierna(A,P,d2,rc-.1,{b:.46,g:1.3});
tierna(A,S,rc,ll-.05,{b:.42,g:1.1});salta(A,P,ll,ab-.05,{b:.2,g:1});m.pad(ab,[43,59,62,67,71,74],2.8,.11,.15);tierna(A,P,ab,ds-.05,{b:.42,g:1.4});salta(A,T,ds,yt-.05,{b:.28,g:.7,mel:0});
tensa(B,u3,fa-.05,{b:.18,g:1});salta(A,P,fa,ov-.05,{b:.2,g:1.2});tierna(A,P,ov,ah-.15,{b:.36,g:1.4});salta(A,T,ah,hq-.05,{b:.25,g:.95});salta(B,T,hq,ld-.1,{b:.3,g:.8,mel:0});m.kick(ld+.22,.5);m.tuba(ld+.22,43,.5,.3);m.caja(ld+.5,91,.12,1);
// motivo
const MO=(t1,t2,g=.15)=>{f.ding(t1,79,g);f.golpe(t1,.3);f.ding(t2,83,g);f.golpe(t2,.45)};MO(u1,d1);MO(u3,d3);[n1+.55,n2+.6].forEach(t=>{f.golpe(t,.5);f.tic(t,.25,400)});
const V=(t,d=.6,g=.3,p=0)=>f.fus(t,d,g,p),Z=(t,g=.7)=>{f.golpe(t,g);f.golpe(t+.02,g*.5);f.tic(t,.3,700)};
bla(.3,1.3,420,.05);for(let i=0;i<4;i++)f.pop(ve+.1+i*.22,.13,380+i*60);f.golpe(e('nunca fallamos'),.4);V(vo,.9,.35);V(e('doblamos en')+.2,.9,.3);f.pasos(e('doblamos en'),8,.15,.11);for(let i=0;i<5;i++){f.golpe(e('bajamos')+.3+i*.3,.3);f.boing(e('bajamos')+.3+i*.3,.07)}
V(pa+.5,1.8,.22);f.pop(pa+.9,.12);f.pop(e('con cincuenta'),.16);f.boing(e('todavia'),.16);f.crujido(ag+.1,.2);f.pasos(ag+.2,11,.12,.14);f.pop(ys+.1,.12);chispas(ro+.1,[83,86,91],.07);f.pop(e('talla'),.17);V(tr+.5,.5,.1);
for(let i=0;i<5;i++)f.tic(pq+.4+i*.15,.1,900);cua(du+.1,.16);f.pop(ba+.1,.12);for(let i=0;i<7;i++)f.pop(ba+.15+i*.15,.06,600+i*40);f.golpe(so,.35);f.ding(so+.05,72,.1);V(qu+.2,1.3,.16);f.boing(te+.1,.18);
V(sy,.7,.5);V(or+.15,.7,.45);V(he+.05,.5,.4);f.pop(he+.48,.25,300);cua(he+.6,.13);V(pe+.05,.6,.4);for(let i=0;i<5;i++)f.tic(pe+.65+i*.05,.1,1200);f.golpe(nd+.1,.3);[t2,t3].forEach(t=>{V(t,.45,.3);f.golpe(t+.5,.45);f.boing(t+.58,.12)});
bla(re,1.6,520,.06);bla(re+.3,1.2,380,.05);f.golpe(di,.2);f.golpe(e('ni una'),.45);bla(mi,.9,480,.04);f.golpe(e('la chancla que'),.3);
f.tic(pr+.4,.12,800);f.tic(pr+.9,.12,800);V(po-.5,.4,.3);f.crujido(po-.08,.5);f.golpe(po-.08,.6);for(let i=0;i<8;i++)f.ding(po-.05+i*.05,90+((i*7)%11),.06);
V(e('me lanzaba'),.9,.28);V(e('me torcia'),.8,.22);f.boing(e('me torcia')+.1,.13);
for(let i=0;i<3;i++)f.golpe(sa+.35+i*.7,.16);f.crujido(e('una maceta'),.35);f.crujido(e('una maceta')+.6,.4);f.crujido(e('resbalar'),.5);f.latido(nv,.5);f.latido(es,.8);f.latido(es+.45,.8);chispas(es+.02,[70,71],.1,.04);f.latido(lj+.1,.6);f.latido(lj+.9,.7);f.latido(lj+1.7,.8);
V(vl,1.2,.55);V(vl+.7,.9,.45);V(cr,1,.45);V(bi+.2,1,.5);f.ding(bi+.7,93,.14);f.ding(bi+.85,93,.12);V(db,.9,.5);f.boing(db+.15,.16);V(yd,.7,.55);
Z(ai+.12,1);f.crujido(ai+.13,.7);for(let i=0;i<9;i++)f.tic(ai+.3+i*.09,.14,500+((i*137)%700));f.golpe(e('a la maceta'),.3);
chispas(fl+.5,[91,88,86,83],.05,.14);f.pop(fl+1.05,.16,600);f.pop(ah1+.4,.13);chispas(ah1+.5,[79,83],.06);for(let i=0;i<12;i++)f.tic(mt+i*.11,.05,500);f.latido(mt+.1,.5);f.latido(mt+.8,.5);
chispas(mj+.3,[83,86,91,95],.08,.1);V(d2+.35,1,.2);chispas(e('fallando a'),[86,91,95,98],.08,.12);
f.pop(rc+.3,.13);for(let i=0;i<5;i++)V(lp+.05+i*.2,.16,.12);f.pasos(ll,9,.13,.14);f.golpe(ab+.2,.3);chispas(ab+.3,[79,83,86,91,95],.07,.14);f.crujido(cc,.6);f.golpe(cc,.35);f.pop(ds+.45,.15,300);f.golpe(qh,.2);f.boing(qh+.15,.13);for(let i=0;i<4;i++)f.tic(qh+.4+i*.14,.1,600);
V(fa-.15,.9,.5);f.pasos(u3,14,.14,.1);chispas(og,[83,86,91,95,98],.08,.1);f.golpe(og,.2);
f.golpe(ah+.6,.3);bla(ah+.3,1.3,300,.03);f.ding(hq+.3,96,.1);f.ding(hq+.5,98,.1);f.tic(yn,.15,700);V(ld-.05,.3,.5);Z(ld+.22,1);cua(ld+.55,.16);
fin();
