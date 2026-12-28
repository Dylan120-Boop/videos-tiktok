// Música y sonidos anclados a palabras. Uso: import{abre}from'../motor/temas.mjs'; const{D,en,m,f,...}=abre('carpeta');
import fs from'fs';import{banda}from'./son.mjs';const PI=Math.PI;
const nor=t=>t.normalize('NFD').replace(/[^a-zA-Z]/g,'').toLowerCase();
export const abre=c=>{const W=JSON.parse(fs.readFileSync(c+'/w.json')),D=JSON.parse(fs.readFileSync(c+'/dur.json')).dur,m=banda(D),f=banda(D),N=W.map(w=>nor(w[0]));
// segundo en que empieza la vez n de una palabra o frase
const en=(p,n=1,d=0)=>{const q=p.split(' ').map(nor);let k=0;for(let i=0;i<N.length;i++)if(q.every((x,j)=>N[i+j]===x)&&++k==n)return W[i][1]+d;throw new Error('no está: '+p+' '+n)};
// saltarina: bajo en 1 y 3, acorde punteado a contratiempo y melodía de campanitas. A: acordes [bajo,a,b,c]; T: melodía
const salta=(A,T,t0,t1,{b=.36,g=1,mel=1,perc=1}={})=>{for(let k=0;t0+k*b<t1-.05;k++){const t=t0+k*b,q=A[(k>>2)%A.length];if(k%2==0){m.tuba(t,q[0]+(k%4?-5:0),b*.75,.17*g);if(perc)m.kick(t,.2*g)}else{[1,2,3].forEach(i=>m.punteo(t,q[i],.075*g,(i-2)*.4));if(perc)m.clap(t,.05*g)}if(perc)m.hat(t+b/2,.05*g);if(mel&&T[k%T.length])m.caja(t,T[k%T.length],.1*g,1.1)}};
// tierna: piano y colchón, melodía de caja de música
const tierna=(A,T,t0,t1,{b=.52,g=1,mel=1}={})=>{for(let k=0;t0+k*b<t1-.05;k++){const t=t0+k*b,q=A[(k>>2)%A.length];if(k%4==0){m.pad(t,q.slice(1),Math.min(b*4.5,Math.max(.8,t1-t+.7)),.045*g,.6);m.piano(t,q[0],.13*g,3)}m.piano(t+b/2,q[1+k%3],.07*g,1.6);if(mel&&T[k%T.length])m.caja(t,T[k%T.length],.1*g,1.8,.1)}};
// tensa: corcheas de bajo y colchón menor que crece
const tensa=(A,t0,t1,{b=.2,g=1}={})=>{for(let k=0;t0+k*b<t1-.05;k++){const t=t0+k*b,q=A[(k>>3)%A.length],u=(t-t0)/(t1-t0);m.punteo(t,q[1+[0,1,2,1][k%4]],.08*g*(.6+.5*u),k%2?.3:-.3);if(k%4==0)m.kick(t,.2*g*(.6+.6*u));if(k%8==0)m.tuba(t,q[0],b*3,.13*g)}};
const hip=(t,g=.3,a=520)=>f.put(t,.2,x=>{const u=x/.2;return(Math.sin(2*PI*(a*x+a*3.4*x*x))+.4*Math.sin(4*PI*(a*x+a*3.4*x*x)))*Math.min(1,x*180)*Math.exp(-x*17)*(u<.9?1:0)},g);
const cua=(t,g=.2,d=.34)=>{let a=0,ph=0;f.put(t,d,x=>{ph+=(300-420*x)/44100;const w=2*(ph%1)-1;a+=.3*(w-a);return a*Math.sin(PI*x/d)**.5},g)};
const sello=(t,g=.6)=>{f.golpe(t,g);f.kick(t,g*.8);f.crujido(t+.02,g*.2)};
const chispas=(t,ns,g=.06,dt=.09)=>ns.forEach((n,i)=>f.ding(t+i*dt,n,g));
const bla=(t,d,a=150,g=.07)=>{for(let q=0,i=0;q<d;i++){const p=a*(1+.25*Math.sin(i*2.3));f.put(t+q,.11,x=>(Math.sin(2*PI*p*x)+.6*Math.sin(4*PI*p*x)+.35*Math.sin(6*PI*p*x))*Math.sin(PI*x/.11),g,Math.sin(i));q+=.13+.05*Math.sin(i*1.7)}};
const fin=()=>{m.guardar(c+'/mus.wav');f.guardar(c+'/fx.wav')};
return{D,en,m,f,salta,tierna,tensa,hip,cua,sello,chispas,bla,fin}};
