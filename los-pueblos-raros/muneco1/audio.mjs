import{abre}from'../motor/temas.mjs';const{D,en,m,f,fin}=abre('muneco1');const PI=Math.PI,s=Math.sin;
// ---- instrumentos de terror
const ruido=()=>f.rnd();
const cuerdas=(t,d,n,g=.05,k=.4)=>[0,1.03,6.02,7.06].forEach((q,i)=>{const h=440*2**((n+q-69)/12);let y=0;m.put(t,d,x=>{const w=2*((h*x*(1+.0015*s(33*x+i)))%1)-1;y+=.09*(w-y);return y*Math.min(1,x/(d*.6))**1.6*Math.min(1,(d-x)*9)*(1-k+k*s(2*PI*(7+i)*x))},g,(i-1.5)*.4)});
const sube=(t,d,g=.16)=>{let ph=0;m.put(t,d,x=>{const u=x/d;ph+=(90+500*u*u)/44100;return(s(2*PI*ph)+.6*s(2*PI*ph*1.06)+.3*f.rnd())*u*u*Math.min(1,(d-x)*60)},g)};
const boom=(t,g=.7)=>f.put(t,2.2,x=>Math.tanh(2*s(2*PI*(34*x+5*(1-Math.exp(-x*9)))))*Math.exp(-x*2.1),g);
const grito=(t,g=.2,d=1.5)=>{let y=0;f.put(t,d,x=>{let v=0;for(const h of[880,932,1245,1319,1865])v+=2*((h*x*(1-.03*x))%1)-1;y+=.35*(v*.25-y);return y*Math.min(1,x*200)*Math.exp(-x*2.3)},g);boom(t,g*2.6)};
const clac=(t,g=.7,p=0)=>{f.put(t,.16,x=>(s(2*PI*1750*x)*.5+s(2*PI*3120*x)*.35+f.rnd()*.8)*Math.exp(-x*75),g,p);f.put(t+.055,.2,x=>(s(2*PI*620*x)+.6*s(2*PI*1430*x)+f.rnd()*.5)*Math.exp(-x*48),g*.9,p);f.put(t,.9,x=>s(2*PI*415*x)*Math.exp(-x*7),g*.12,p)};
const puerta=t=>{let y=0;f.put(t,1,x=>{const n=ruido();y+=.5*(n-y);return(n-y)*Math.min(1,x*20)*Math.exp(-x*3)},.32);f.golpe(t+.75,.9);f.kick(t+.75,.6)};
const motor=(t0,t1,g=.1)=>{let y=0,a=0;f.put(t0,t1-t0,x=>{a+=(27+2.2*s(.7*x)+1.2*s(1.9*x))/44100;const w=2*(a%1)-1;y+=.05*(w+.35*s(4*PI*a)+.25*f.rnd()-y);return y*3*Math.min(1,x*3)*Math.min(1,(t1-t0-x)*3)},g)};
const chirrido=(t,d=.6,g=.05,h=900)=>{let ph=0;f.put(t,d,x=>{ph+=h*(1+.25*s(x*9)+.05*f.rnd())/44100;return(2*(ph%1)-1)*s(PI*x/d)},g,.3)};
const susurro=(t,d,g,p)=>{let a=0,b=0;f.put(t,d,x=>{const n=f.rnd();a+=.42*(n-a);b+=.12*(a-b);return(a-b)*Math.max(0,s(x*21+p*9))*s(PI*x/d)},g,p)};
// lengua mojada y risa muda
const lame=(t,d)=>{let y=0;f.put(t,d,x=>{const u=x/d,c=.08+.25*u;y+=c*(f.rnd()-y);return y*(.55+.45*s(x*95+6*s(x*13)))*s(PI*u)},.75)};
const huele=t=>{let a=0,b=0;f.put(t,.42,x=>{a+=.5*(f.rnd()-a);b+=.2*(a-b);return(a-b)*(x/.42)**1.4*Math.min(1,(.42-x)*30)},.5)};
// cohete lejano, fósforo, paja y tictac
const cohete=(t,g=.1,p=0)=>{f.put(t,.7,x=>s(2*PI*(700+1400*x)*x)*x*Math.min(1,(.7-x)*20),g*.22,p);let y=0;f.put(t+.72,1.3,x=>{y+=.12*(f.rnd()-y);return y*3*Math.exp(-x*5)+.35*f.rnd()*(f.rnd()>.6?1:0)*Math.exp(-x*3)*Math.min(1,x*4)},g,p)};
const fosforo=(t,g=.2)=>{let y=0;f.put(t,.9,x=>{const n=f.rnd();y+=.35*(n-y);return(n-y)*(Math.min(1,x*60)*Math.exp(-x*5)+.12*Math.exp(-x*1.2))},g)};
const paja=(t,d,g=.12)=>{let y=0,e=0;f.put(t,d,x=>{const n=f.rnd();y+=.45*(n-y);if(f.rnd()>.9975)e=1;e*=.9985;return(n-y)*(e*.9+.1)*s(PI*x/d)},g)};
const tictac=(a,b,g=.13,p=.5)=>{for(let t=a,i=0;t<b;t+=p,i++)f.tic(t,g,i%2?1250:1650)};
// ---- cama: calle de fiesta, casa muda
m.grave(0,D,.055,41);m.viento(0,D,.07);
const casa1=en('lo sigues'),fu=en('afuera'),Q=en('la a',1);m.grave(casa1,fu-casa1,.04,61.5);
for(let t=.3,i=0;t<D-1;t+=1.35+((i*7)%5)*.33,i++){const d=t>casa1&&t<fu;cohete(t,d?.022:.055,((i*3)%7-3)/4)}
// gancho
grito(.02,.13,1.3);cuerdas(.9,2.2,57,.045);boom(en('muneco'),.45);
m.caja(en('y este'),69,.05,3);m.caja(en('y este')+.55,72,.045,3);m.caja(en('y este')+1.1,68,.05,3);
boom(en('el muneco tiene'),.4);f.susto(en('tu cara'),.14,1.5);cuerdas(en('tu cara'),2.2,58,.045,.6);
m.caja(en('tu abuela'),69,.05,3);f.latido(en('tu abuela')+.6,.4);f.latido(en('tu abuela')+1.3,.4);
['uno','dos','tres quemalo'].forEach((w,i)=>{const t=en(w);f.fus(t-.12,.3,.13);f.golpe(t,.4);f.kick(t,.45);m.piano(t,[45,44,41][i],.2,2.4)});
sube(en('o el se')+.1,1.3,.1);boom(en('vida')-.05,.6);paja(en('o el se'),.8,.2);
// el primo
[0,.35,.7,1.05].forEach((q,i)=>m.caja(en('pero tu')+q,[76,72,76,72][i],.045,2));paja(en('le pone'),1.3,.25);f.fus(en('le pone')+.1,.4,.15);boom(en('chaqueta'),.4);
f.latido(en('y al'),.45);f.latido(en('y al')+.6,.48);susurro(en('y al')+.35,1.1,.3,-.5);susurro(en('nombre',2),1.0,.35,.5);
const so=en('el muneco sonrie');for(let i=0;i<6;i++)f.crujido(so+.45+i*.14,.2+.04*i);sube(so-.6,1.1,.1);cuerdas(so+.4,2,59,.05,.7);f.susto(so+1.35,.13,1.3);
tictac(en('faltan'),en('todos salen')-.1,.2,.5);boom(en('cinco minutos'),.4);
for(let i=0;i<4;i++)fosforo(en('todos salen')+.2+i*.32,.14);f.pasos(en('todos salen'),4,.4,.3);
sube(en('pero la'),en('esta vacia')-en('pero la')-.05,.14);grito(en('esta vacia'),.14,1.5);boom(en('vacia'),.5);
paja(en('hay un'),1.5,.2);cuerdas(en('hay un'),2.2,50,.045);puerta(en('y entra')-.35);chirrido(en('y entra')+.1,.9,.05,620);grito(en('a tu casa')-.05,.2,1.6);
// casa
f.pasos(en('lo sigues'),3,.45,.35);[casa1,casa1+.8].forEach(t=>f.latido(t,.45));
['la sala','el pasillo','tu cuarto'].forEach((w,i)=>{const t=en(w);f.pasos(t+.1,2,.5,.35);m.piano(t,[45,44,41][i],.22,2.4);f.crujido(t+.6,.3);f.latido(t+.35,.45);f.latido(t+.95,.45)});
tictac(casa1,en('en tu cama'),.07,.5);chirrido(en('tu cuarto'),.9,.05,540);
[0,.55,1.1,1.65].forEach((q,i)=>f.latido(en('en tu cama')+q,.42+.03*i));cuerdas(en('en tu cama'),2.5,56,.05);
sube(en('jalas'),en('es tu primo')-en('jalas')-.05,.16);f.fus(en('jalas')+.45,.5,.25);grito(en('es tu primo')-.03,.24,2);boom(en('primo',2),.55);
f.tic(en('botones'),.2,900);f.tic(en('botones')+.12,.2,1300);cuerdas(en('tiene botones'),1.9,57,.045,.7);
paja(en('y le sale'),2,.32);for(let i=0;i<4;i++)f.crujido(en('y le sale')+.5+i*.2,.22);
f.latido(fu,.45);f.latido(fu+.7,.45);sube(fu+.6,en('diez')-fu-.65,.1);
// cuenta: campana y golpe por número
['diez','nueve','ocho','siete','seis','cinco cuatro','cuatro'].forEach((w,i)=>{const t=en(w);boom(t,.42);f.ding(t,76-i,.1);f.golpe(t,.35)});
tictac(en('diez'),en('miras por'),.1,.5);tictac(en('siete'),en('que haces'),.1,.5);
cuerdas(en('miras por'),2,50,.04);m.pad(en('tu familia'),[57,60,64],3.4,.035,1);[0,.5,1,1.5,2,2.5].forEach((q,i)=>m.caja(en('tu familia')+q,[69,72,76,74,72,68][i],.05,3));
boom(en('tiene tu chaqueta'),.45);f.susto(en('tiene tu cara y')+.35,.15,1.5);for(let i=0;i<3;i++)f.crujido(en('tiene tu cara y')+.15+i*.14,.25);cuerdas(en('y te saluda'),1.4,58,.045,.7);
[0,.5].forEach(q=>f.latido(en('te miras')+q,.5));sube(en('te miras')+.4,en('son de trapo')-en('te miras')-.5,.13);grito(en('son de trapo')-.05,.17,1.4);paja(en('son de trapo'),1.4,.3);
boom(en('falta el'),.55);f.susto(en('falta el'),.1,1.2);
f.latido(en('y todos miran'),.5);f.latido(en('y todos miran')+.65,.5);boom(en('miran tu'),.6);cuerdas(en('miran tu'),2,57,.05,.7);sube(en('miran tu'),en('que haces')-en('miran tu')-.05,.13);clac(en('que haces')-.05,.4);
// votación
for(let t=Q,k=0;t<D-.3;t+=.5,k++){f.tic(t,.1,k%2?1300:1700);m.kick(t,.32);if(k%2==0)m.bajo(t,[33,33,34,32][(k>>1)%4],.9,.2)}
boom(en('sigueme'),.5);f.susto(en('sigueme'),.12,1.4);f.ding(Q,76,.1);f.ding(en('o la b'),71,.1);m.pad(Q,[45,52,57,60],D-Q,.03,1);sube(D-2,1.95,.12);boom(D-.5,.4);
fin();
