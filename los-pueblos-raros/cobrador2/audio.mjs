import{abre}from'../motor/temas.mjs';const{D,en,m,f,fin}=abre('cobrador2');const PI=Math.PI,s=Math.sin;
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
// ---- cama
m.grave(0,D,.06,41);m.grave(20,D-20,.035,61.5);m.viento(0,D,.1);f.lluvia(0,D,.028);
const fr=en('segunda parada',2),Q=en('la a',2);motor(0,fr+1.9,.022);motor(Q,D,.02);
// gancho
grito(.02,.16,1.5);cuerdas(1.4,2.2,57,.05);f.fus(en('le das'),.4,.15);m.caja(en('foto'),69,.06,2);
for(let i=0;i<3;i++)huele(en('huele')-.35+i*.42);
lame(en('lo lame')+.05,1.25);sube(en('lo lame')+.2,en('clac')-en('lo lame')-.25,.14);
clac(en('clac'),1);grito(en('clac')+.04,.22,1.4);boom(en('huecos'),.45);
cuerdas(en('justo en'),2.3,58,.055,.6);f.latido(en('justo en'),.45);f.latido(en('justo en')+.7,.5);
f.crujido(en('sonrie'),.35);chirrido(en('sonrie')+.1,.6,.03,700);f.fus(en('te lo'),.35,.16);
for(let t=en('sube'),i=0;t<en('sube')+1.5;t+=.2,i++){f.golpe(t,.34-.02*i);f.tic(t+.04,.13,700+60*(i%3))}
// calma falsa y reflejo
m.caja(en('crees que'),69,.05,3);m.caja(en('crees que')+.7,72,.045,3);m.caja(en('crees que')+1.4,68,.05,3);
sube(en('pero miras'),en('reflejo')-en('pero miras')-.1,.13);f.susto(en('reflejo')+.05,.17,1.6);cuerdas(en('ya no tiene'),2,59,.05,.7);
[0,.09,.18,.27].forEach(q=>f.tic(en('y el letrero')+.3+q,.16,900+q*900));
['primera parada','segunda parada','ultima parada'].forEach((w,i)=>{const t=en(w);f.ding(t,[76,73,69][i],.12);f.golpe(t,.4);f.kick(t,.45);m.piano(t,[45,44,41][i],.2,2.5)});boom(en('tu cara'),.6);
// la chica escribe
f.latido(en('la chica'),.45);f.latido(en('la chica')+.75,.45);f.latido(en('la chica')+1.5,.5);
const e=en('con un dedo');for(let i=0;i<8;i++)chirrido(e+.2+i*.24,.2,.028,1500+260*((i*5)%4));cuerdas(en('mira al'),2.4,56,.05);boom(en('conductor'),.5);
f.crujido(en('te levantas'),.35);f.pasos(en('caminas'),4,.42,.35);
for(let i=0;i<4;i++)f.crujido(en('giran')-.15+i*.12,.35);f.susto(en('giran'),.12,1.3);
clac(en('clac',2),.6,-.4);clac(en('clac',3),.75,.4);
for(let t=en('el te'),i=0;t<en('llegas')+.6;t+=.19,i++)f.golpe(t,.3+.015*i);f.pasos(en('llegas'),2,.42,.35);
cuerdas(en('el conductor no'),2.2,50,.045);
// fotos
[0,.5,1,1.5].forEach((q,i)=>m.caja(en('en su tablero')+q,[69,72,68,65][i],.055,3));boom(en('cientos'),.55);boom(en('una cara'),.5);
f.crujido(en('se mueve'),.3);sube(en('una se'),en('es la chica')-en('una se'),.12);boom(en('es la chica'),.65);
for(let t=en('es la chica')+.7;t<en('voltee');t+=.45)f.latido(t,.42);
grito(en('voltee')+.78,.17,1.7);
// segunda parada: el bus frena y todo calla
f.ding(fr,73,.13);boom(fr,.55);chirrido(en('frena')-.15,1.1,.09,1250);chirrido(en('frena')-.1,1,.05,1870);puerta(en('frena')+.55);
f.latido(en('quieres'),.5);f.latido(en('quieres')+.65,.5);sube(en('quieres'),en('boca',2)-en('quieres'),.12);
f.susto(en('boca',2),.15,1.4);[0,.6,1.2].forEach(q=>f.latido(en('boca',2)+.3+q,.5));
[0,.45,.85,1.2,1.5,1.75].forEach((q,i)=>f.crujido(en('y entonces')+.5+q,.22+.05*i));sube(en('y entonces'),en('voltea')-en('y entonces')-.05,.18);
grito(en('voltea'),.24,2);boom(en('ojos',4),.55);cuerdas(en('tiene tus'),1.7,57,.04,.6);boom(en('boca',3),.6);cuerdas(en('tiene tu boca'),1.6,58,.042,.7);
f.crujido(en('sonrie',2)-.1,.45);chirrido(en('sonrie',2),.8,.045,640);f.susto(en('sonrie',2)+.1,.14,1.4);clac(en('que haces')-.05,.8);
// votación
for(let t=Q,k=0;t<D-.3;t+=.5,k++){f.tic(t,.1,k%2?1300:1700);m.kick(t,.32);if(k%2==0)m.bajo(t,[33,33,34,32][(k>>1)%4],.9,.2)}
boom(en('arrancas'),.4);f.susto(en('sigueme'),.12,1.4);boom(en('sigueme'),.5);f.ding(Q,76,.1);f.ding(en('o la b'),71,.1);m.pad(Q,[45,52,57,60],D-Q,.03,1);sube(D-2,1.95,.12);boom(D-.5,.4);
fin();
