// Instrumentos propios sintetizados. Uso: const m=banda(seg), f=banda(seg); ...; m.guardar('mus.wav')
import fs from 'fs';export const sr=44100;const s=Math.sin,P2=Math.PI*2;export const hz=m=>440*2**((m-69)/12);
// TK=1: usa tiktok/<episodio>/warp.json para mover cada nota y efecto a los tiempos de la voz nueva
const epi=process.argv[1]?.split(/[\\/]/).at(-2),TK=process.env.TK&&JSON.parse(fs.readFileSync(`tiktok/${epi}/warp.json`)),W=TK&&TK.WARP;
const mover=t=>{if(!W)return t;let k=1;while(k<W.length-1&&W[k][1]<=t)k++;const a=W[k-1],b=W[k];return a[0]+(b[1]>a[1]?(t-a[1])/(b[1]-a[1]):0)*(b[0]-a[0])};
// con MAPA=carpeta/mapa.json los sonidos se mueven a los tiempos de la voz nueva
const MP=process.env.MAPA?JSON.parse(fs.readFileSync(process.env.MAPA)):0;const nuevo=t=>{if(!MP)return t;const{de,a}=MP;let k=1;while(k<de.length-1&&t>de[k])k++;return a[k-1]+(a[k]-a[k-1])*Math.min(1,(t-de[k-1])/Math.max(.001,de[k]-de[k-1]))};
export const banda=dur0=>{const dur=TK?JSON.parse(fs.readFileSync(`tiktok/${epi}/dur.json`)).dur:MP?MP.dur:dur0;const N=Math.round(dur*sr),L=new Float32Array(N),R=new Float32Array(N);let sd=7;const rnd=()=>((sd=sd*16807%2147483647)/2147483647)*2-1;
const put=(t,d,f,g=1,pan=0)=>{const a=Math.round((W?mover(t):nuevo(t))*sr),n=Math.round(d*sr),l=g*Math.min(1,1-pan),r=g*Math.min(1,1+pan);for(let i=0;i<n&&a+i<N;i++){if(a+i<0)continue;const v=f(i/sr);L[a+i]+=v*l;R[a+i]+=v*r}};
const b={put,rnd,
kick:(t,g=.7)=>put(t,.32,x=>s(P2*(48*x+9*(1-Math.exp(-x*28))))*Math.exp(-x*11),g),
clap:(t,g=.3)=>{let y=0;put(t,.2,x=>{const n=rnd();y+=.45*(n-y);return(n-y)*Math.exp(-x*22)},g)},
hat:(t,g=.1)=>{let y=0;put(t,.06,x=>{const n=rnd(),h=n-y;y=n;return h*Math.exp(-x*80)},g,.25)},
tic:(t,g=.12,f=2100)=>put(t,.05,x=>s(P2*f*x)*Math.exp(-x*140),g,-.3),
caja:(t,m,g=.16,d=2.2,p=.15)=>{const f=hz(m);put(t,d,x=>(s(P2*f*x)+.35*s(P2*f*2.01*x)*Math.exp(-x*3)+.22*s(P2*f*5.4*x)*Math.exp(-x*14))*Math.exp(-x*2.4)*Math.min(1,x*600),g,p)},
piano:(t,m,g=.2,d=2.6)=>{const f=hz(m);put(t,d,x=>{let v=0;for(let k=1;k<7;k++)v+=s(P2*f*k*(1+k*k*.0002)*x)*Math.exp(-x*(1.1+k*.7))/k**1.25;return v*Math.min(1,x*300)*Math.min(1,(d-x)*8)},g,(m-64)/60)},
pad:(t,ns,d,g=.05,a=1)=>ns.forEach((m,i)=>{const f=hz(m);put(t,d,x=>(s(P2*f*x)+.5*s(P2*f*1.004*x+1)+.3*s(P2*f*2*x+.4*s(P2*.3*x))+.14*s(P2*f*3*x))*Math.min(1,x/a)*Math.min(1,(d-x)/a),g,(i%3-1)*.3)}),
bajo:(t,m,d,g=.3)=>{let y=0;const f=hz(m);put(t,d,x=>{const w=2*((f*x)%1)-1;y+=(.04+.12*Math.exp(-x*12))*(w-y);return y*Math.min(1,x*200)*Math.min(1,(d-x)*40)},g)},
punteo:(t,m,g=.2,p=0)=>{const n=Math.round(sr/hz(m)),q=Float32Array.from({length:n},rnd);let i=0;put(t,1.1,x=>{const v=q[i];q[i]=.496*(q[i]+q[(i+1)%n]);i=(i+1)%n;return v*Math.min(1,(1.1-x)*20)},g,p)},
tuba:(t,m,d=.3,g=.3)=>{const f=hz(m);put(t,d,x=>Math.tanh(1.6*(s(P2*f*x)+.45*s(P2*2*f*x)+.2*s(P2*3*f*x)))*Math.min(1,x*60)*Math.min(1,(d-x)*18),g)},
golpe:(t,g=.5)=>{let y=0;put(t,.3,x=>{y+=.12*(rnd()-y);return(s(P2*128*x)+.6*s(P2*211*x)+y*3)*Math.exp(-x*24)},g)},
fus:(t,d=.5,g=.3,up=1)=>{let y=0,z=0;put(t,d,x=>{const u=x/d,k=.04+.3*(up?u:1-u);y+=k*(rnd()-y);z+=.02*(y-z);return(y-z)*s(Math.PI*u)**1.5*2.2},g)},
ding:(t,m=84,g=.18)=>{const f=hz(m);put(t,1.6,x=>(s(P2*f*x)+.5*s(P2*f*2.76*x)*Math.exp(-x*4)+.25*s(P2*f*5.4*x)*Math.exp(-x*9))*Math.exp(-x*3.4),g,.1)},
pop:(t,g=.3,f=420)=>put(t,.12,x=>s(P2*(f*x+f*4*x*x))*Math.exp(-x*32),g),
boing:(t,g=.25)=>put(t,.5,x=>s(P2*170*x+5*s(P2*11*x)*Math.exp(-x*4))*Math.exp(-x*6),g),
susto:(t,g=.4,d=1.3)=>{let z=0;put(t,d,x=>{const e=Math.min(1,x*70)*Math.exp(-x*2.8);z+=.3*(rnd()-z);return([311,330,466,494,698].reduce((a,f)=>a+s(P2*f*x*(1+.004*s(34*x))),0)*.2+z*.35)*e},g);b.kick(t,g*2)},
grave:(t,d,g=.2,f=46)=>put(t,d,x=>(s(P2*f*x)+.5*s(P2*f*1.06*x)+.25*s(P2*f*2*x))*Math.min(1,x/1.2)*Math.min(1,(d-x)/.5),g),
latido:(t,g=.5)=>{b.kick(t,g);b.kick(t+.2,g*.6)},
fuego:(t,d,g=.4)=>{let y=0,z=0,c=0;put(t,d,x=>{y+=.09*(rnd()-y);z+=.012*(y-z);if(rnd()>.9993)c=1;c*=.985;return((y-z)*(2.4+.8*s(P2*9*x)*s(P2*2.3*x))+c*rnd()*.4)*Math.min(1,x*9)*Math.min(1,(d-x)*4)},g)},
rugido:(t,d=1.4,g=.45,f=62)=>{let y=0,ph=0;put(t,d,x=>{const u=x/d,q=f*(1+.5*s(Math.PI*u))*(1+.05*rnd());ph+=q/sr;const w=2*(ph%1)-1;y+=.16*(w*(1+.6*s(P2*27*x))+.45*rnd()-y);return Math.tanh(y*2.6)*s(Math.PI*Math.min(1,u*1.02))**.7},g)},
coc:(t,g=.3,f=620,d=.11)=>{let ph=0,y=0;put(t,d,x=>{const u=x/d;ph+=f*(1+.55*s(Math.PI*u))/sr;const w=2*(ph%1)-1;y+=.5*(w-y);return(y*.7+.4*s(P2*ph*2))*s(Math.PI*u)},g)},
cacareo:(t,g=.3)=>{[0,.13,.26].forEach(q=>b.coc(t+q,g,560,.09));b.coc(t+.4,g*1.25,740,.38)},
crujido:(t,g=.35)=>[0,.05,.08,.16].forEach((q,i)=>put(t+q,.05,x=>rnd()*Math.exp(-x*90)+.5*s(P2*900*x)*Math.exp(-x*120),g*(1-i*.15))),
hervir:(t,d,g=.12)=>{for(let q=0;q<d;q+=.07+.05*(rnd()+1))b.pop(t+q,g*(.6+.4*rnd()),240+160*(rnd()+1))},
pasos:(t,n,dt=.3,g=.2)=>{for(let i=0;i<n;i++)put(t+i*dt,.12,x=>(s(P2*95*x)+.3*rnd())*Math.exp(-x*42),g,i%2?.2:-.2)},
lluvia:(t,d,g=.1)=>{let y=0;put(t,d,x=>{const n=rnd();y+=.35*(n-y);return(n-y)*Math.min(1,x*4)*Math.min(1,(d-x)*4)},g)},
viento:(t,d,g=.3)=>{let y=0;put(t,d,x=>{y+=.018*(rnd()-y);return y*4*(.6+.4*s(x*1.9))*Math.min(1,x)*Math.min(1,d-x)},g)},
guardar:f=>{if(TK)f='tiktok/'+f;let mx=0;for(let i=0;i<N;i++){L[i]=Math.tanh(L[i]);R[i]=Math.tanh(R[i]);mx=Math.max(mx,Math.abs(L[i]),Math.abs(R[i]))}const o=Buffer.alloc(44+N*4);o.write('RIFF');o.writeUInt32LE(36+N*4,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(2,22);o.writeUInt32LE(sr,24);o.writeUInt32LE(sr*4,28);o.writeUInt16LE(4,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(N*4,40);for(let i=0;i<N;i++){o.writeInt16LE(L[i]*31000,44+i*4);o.writeInt16LE(R[i]*31000,46+i*4)}fs.writeFileSync(f,o);console.log(f,'pico',mx.toFixed(2))}};if(TK){for(const k of['lluvia','viento','fuego','grave']){const q=b[k];b[k]=(t,d,...r)=>q(t,Math.max(.2,mover(t+d)-mover(t)),...r)}const q=b.pad;b.pad=(t,n,d,...r)=>q(t,n,Math.max(.3,mover(t+d)-mover(t)),...r)}return b};
