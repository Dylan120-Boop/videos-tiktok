import{abre}from'../motor/temas.mjs';const{D,en,m,f,fin}=abre('muneco2');const PI=Math.PI,s=Math.sin;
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
// campana de iglesia, tela que se rasga, forcejeo
const campana=(t,g=.3)=>{[[.5,1,1.1],[1,.9,1.6],[1.19,.55,2],[1.5,.4,2.4],[2,.45,2.8],[2.74,.2,4],[3.76,.12,6]].forEach(([q,a,k],i)=>f.put(t,3.2,x=>s(2*PI*196*q*x+.3*i)*Math.exp(-x*k)*Math.min(1,x*400),g*a*.5,(i%3-1)*.2));f.golpe(t,g*.8)};
const rasga=(t,d,g=.4)=>{let y=0;f.put(t,d,x=>{const n=f.rnd();y+=.3*(n-y);return(n-y)*(.35+.65*(s(x*(260+300*x))>0))*Math.min(1,x*30)*Math.min(1,(d-x)*12)},g)};
const forcejeo=(t,d,g=.16)=>{let y=0;f.put(t,d,x=>{y+=.2*(f.rnd()-y);return y*(.3+.7*Math.abs(s(x*11)))*s(PI*x/d)*2},g)};
// ---- cama: calle de fiesta hasta la 12, luego alivio, luego silencio malo
m.grave(0,D,.055,41);m.viento(0,D,.06);
const c12=en('doce'),fal=en('pero falta'),Q=en('la a',2);
for(let t=.5,i=0;t<D-1;t+=1.35+((i*7)%5)*.33,i++){if(t>en('corres')&&t<en('te cargan'))continue;const b=t>c12&&t<fal;cohete(t,b?.085:t>fal?.016:.04,((i*3)%7-3)/4)}
// gancho
grito(.02,.13,1.3);cuerdas(.7,2.2,57,.045);boom(en('chaqueta'),.45);forcejeo(en('le quitas'),1.1);
{const t=en('tres');boom(t,.45);f.ding(t,72,.1);f.golpe(t,.4)}tictac(en('tres'),en('tu papa'),.15,.5);
cuerdas(en('tu papa'),1.7,50,.04);grito(en('ahi esta'),.14,1.1);
f.latido(en('no te')+.2,.36);f.latido(en('no te')+.85,.45);m.piano(en('no te')+.1,45,.14,2.4);
f.pasos(en('todos suben'),5,.3,.4);sube(en('todos suben')+.3,1.6,.09);
// pasillo
f.pasos(en('corres'),4,.3,.45);chirrido(en('corres')-.05,.6,.04,620);
[0,.5,1,1.5].forEach((q,i)=>f.latido(en('pero tus')+q,.42+.03*i));paja(en('pero tus')+.2,1.9,.32);f.golpe(en('paja')+.25,.7);boom(en('paja'),.45);
forcejeo(en('te cargan'),1.1,.2);cuerdas(en('te cargan'),1.3,56,.045);
for(let i=0;i<3;i++)f.crujido(en('te sientan')+.3+i*.25,.3);f.golpe(en('silla')+.1,.6);m.piano(en('te sientan'),44,.2,2.4);
susurro(en('quieres'),1.5,.28,0);sube(en('quieres')+.3,en('cosida')-en('quieres')-.35,.13);f.susto(en('cosida'),.14,1.5);boom(en('cosida'),.5);
// la abuela
f.pasos(en('solo tu abuela'),3,.6,.3);m.caja(en('solo tu abuela'),69,.05,3);m.caja(en('solo tu abuela')+.7,72,.045,3);m.caja(en('solo tu abuela')+1.4,68,.05,3);
m.pad(en('te mira'),[57,60,64],3.6,.035,1);[0,.6,1.2,1.97,2.5,3.1].forEach((q,i)=>m.caja(en('te mira')+q,[69,72,76,74,72,69][i],.045,3));
susurro(en('te dice'),1.3,.3,.5);susurro(en('quitale'),1.0,.2,-.5);f.latido(en('quitale'),.45);f.latido(en('quitale')+.6,.48);
tictac(en('antes de'),en('una'),.16,.5);sube(en('antes de')+.6,en('una')-en('antes de')-.65,.11);
// campanadas: las que se dicen y las que faltan en medio
const C=['una','dos','siete','ocho','nueve','diez','once'].map(w=>en(w));
C.forEach((t,i)=>{campana(t-.03,.34);boom(t,.34+.02*i)});
[3,4,5,6].forEach((_,i)=>campana(en('el otro')+.55+i*((C[2]-en('el otro')-1)/4),.15));
fosforo(en('fosforo')-.2,.32);cuerdas(en('el otro'),1.9,54,.045);cuerdas(en('tiene tu cara'),1.3,57,.04);
sube(en('tiene tu sonrisa')-.2,1.3,.12);f.susto(en('sonrisa')+.25,.13,1.3);
for(let t=en('se agacha'),i=0;t<en('nueve')-.1;t+=.55,i++)f.latido(t,.42+.02*i);paja(en('y lo agarras'),1,.25);f.golpe(en('agarras')+.25,.5);
grito(en('nueve')+.25,.1,1);
forcejeo(en('jalas'),1.7,.3);for(let i=0;i<4;i++)f.crujido(en('jalas')+.2+i*.32,.25);sube(en('jalas'),en('la chaqueta sale')-en('jalas')-.05,.16);
rasga(en('la chaqueta sale')-.1,.9,.42);f.fus(en('sale')+.15,.5,.2);grito(en('sale')+.3,.13,1.5);boom(en('sale')+.3,.45);
paja(en('debajo')-.1,1.9,.4);f.golpe(en('debajo')+.95,.45);paja(en('solo paja'),1.2,.25);m.piano(en('solo paja'),45,.18,2.6);
// la doce y el alivio
campana(c12-.03,.42);boom(c12,.45);for(let i=0;i<6;i++)cohete(c12+.1+i*.33,.1,(i%3-1)*.6);
[[57,60,64],[53,57,60],[60,64,67],[55,59,62]].forEach((a,i)=>{const t=en('te miras')+i*((fal-.5-en('te miras'))/4),d=(fal-.5-en('te miras'))/4;m.pad(t,a,d+.3,.045,1);for(let k=0;k<4;k++)m.caja(t+k*d/4,a[k%3]+12+(k==3?5:0),.05,2)});
puerta(en('tu primo')-.5);f.fus(en('son tuyas')-.1,.5,.14);
// falta alguien
boom(fal,.5);m.viento(fal,8,.05);f.latido(fal+.5,.42);f.latido(fal+1.1,.45);
for(let i=0;i<2;i++)f.crujido(en('miras la')+.3+i*.5,.28);sube(en('miras la')+.3,en('y no esta')-en('miras la')-.35,.12);grito(en('y no esta'),.16,1.8);
cuerdas(en('hay un muneco'),2.5,50,.045);paja(en('hay un muneco')+.4,1.6,.18);
['tiene su','tiene sus'].forEach((w,i)=>{m.piano(en(w),[44,41][i],.22,2.4);f.latido(en(w)+.1,.45);f.latido(en(w)+.7,.45)});
chirrido(en('y en la puerta')+.1,1.5,.055,520);f.golpe(en('casa',2)+.2,.3);
[0,.7,1.4].forEach((q,i)=>m.caja(en('tu abuela te')+q,[69,72,68][i],.05,3));cuerdas(en('esta sonriendo'),1.7,58,.045,.7);
sube(en('esta sonriendo')+.3,en('demasiado')-en('esta sonriendo')-.35,.13);f.susto(en('demasiado'),.15,1.7);boom(en('demasiado'),.6);
clac(en('que haces')-.05,.4);
// votación
for(let t=Q,k=0;t<D-.3;t+=.5,k++){f.tic(t,.1,k%2?1300:1700);m.kick(t,.32);if(k%2==0)m.bajo(t,[33,33,34,32][(k>>1)%4],.9,.2)}
boom(en('sigueme'),.5);f.susto(en('sigueme'),.12,1.4);f.ding(Q,76,.1);f.ding(en('o la b'),71,.1);m.pad(Q,[45,52,57,60],D-Q,.03,1);sube(D-2,1.95,.12);boom(D-.5,.4);
fin();
