import{abre}from'../motor/temas.mjs';const{D,en,m,f,fin}=abre('cobrador1');const PI=Math.PI,s=Math.sin;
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
// ---- cama
m.grave(0,D,.06,41);m.grave(20,D-20,.035,61.5);m.viento(0,D,.1);
const sal=en('corres'),dent=en('y la puerta se');f.lluvia(0,dent+.7,.035);f.lluvia(sal-3.6,dent-sal+4,.1);f.lluvia(dent,D-dent,.02);motor(0,D,.022);
// gancho
grito(.02,.16,1.6);cuerdas(1.5,2.6,57,.05);boom(en('cara'),.5);for(let i=0;i<9;i++)f.tic(en('baja del')+i*.13,.13,500+i*37);chirrido(en('baja del'),1.1,.03);
sube(en('y se lleva lo'),2.1,.1);boom(en('de ti'),.6);cuerdas(en('y tu acabas'),2.6,55,.045);
f.latido(en('sin boleto'),.4);f.latido(en('sin boleto')+.8,.5);
// noche y parada
[0,1.05].forEach(q=>f.ding(en('son las doce')+q,55,.16));f.pasos(sal,7,.16,.3);puerta(en('se cierra'));
cuerdas(en('el conductor no'),2.4,50,.04);
['uno','dos','tres'].forEach((w,i)=>{const t=en(w,w=='tres'?2:1);f.golpe(t,.45);f.kick(t,.5);m.piano(t,[45,46,44][i],.2,3)});f.ding(en('timbre')+.1,83,.12);boom(en('cara',2),.55);
// asiento
m.caja(en('a tu lado hay'),69,.07,3);m.caja(en('a tu lado hay')+.7,72,.06,3);m.caja(en('a tu lado hay')+1.4,68,.06,3);
cuerdas(en('entonces ves'),5.4,56,.05,.6);boom(en('ojos'),.5);boom(en('boca'),.55);sube(en('y todos voltean'),1.5,.13);f.susto(en('hacia ti'),.16,1.4);
for(let t=en('hacia ti')+1;t<en('clac');t+=.62)f.latido(t,.38);chirrido(en('algo se'),.7,.05,420);
[1,2,3].forEach(i=>clac(en('clac',i),.5+.1*i,[-.5,.5,0][i-1]));
for(let t=en('cuatro manos'),i=0;t<en('es el',2);t+=.27,i++){f.golpe(t,.35);f.tic(t+.04,.16,700+60*(i%3))}
grito(en('es el',2),.2,1.6);cuerdas(en('lleva bocas'),4.4,54,.045,.5);
for(let i=0;i<12;i++)susurro(en('y todas susurran')+i*.13,.8,.12,((i*7)%11)/5.5-1);
f.crujido(en('se descuelga'),.4);sube(en('ella busca'),4.9,.17);for(let t=en('ella busca'),i=0;t<en('clac',4)-.7;t+=.66-.03*i,i++)f.latido(t,.35+.035*i);
f.fus(en('busca en un'),.5,.18);f.fus(en('busca en el'),.4,.2);f.crujido(en('levanta su'),.4);
// el clac
const C=en('clac',4);clac(C,1);grito(C+.05,.27,1.9);f.golpe(en('suelo'),.35);cuerdas(en('la chica ya'),2.6,58,.05,.7);boom(en('cara',3),.7);
f.latido(en('no grita'),.5);f.latido(en('no puede'),.5);
m.caja(en('pero su'),69,.06,3);m.caja(en('y te deja'),68,.06,3);f.crujido(en('es un boleto'),.2);boom(en('foto'),.55);sube(en('viaje'),1.5,.12);boom(en('regreso'),.75);
[0,.3,.55,.75].forEach((q,i)=>f.crujido(en('gira la')+q,.3+.06*i));cuerdas(en('y con la voz'),2.7,57,.05);
f.susto(en('boleto',5)-.12,.17,1.6);
// votación
const Q=en('la a');for(let t=Q,k=0;t<D-.3;t+=.5,k++){f.tic(t,.1,k%2?1300:1700);m.kick(t,.32);if(k%2==0)m.bajo(t,[33,33,34,32][(k>>1)%4],.9,.2)}
f.ding(Q,76,.1);f.ding(en('o la b'),71,.1);m.pad(Q,[45,52,57,60],D-Q,.03,1);sube(D-2,1.95,.12);boom(D-.5,.4);
fin();
