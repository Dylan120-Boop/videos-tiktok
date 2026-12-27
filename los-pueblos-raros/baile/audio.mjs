// Música propia sintetizada: 16 s a 120 bpm. Salida: audio.wav (44,1 kHz, estéreo)
import fs from 'fs';const sr=44100,N=16*sr,L=new Float32Array(N),R=new Float32Array(N);let sd=7;const rnd=()=>((sd=sd*16807%2147483647)/2147483647)*2-1;
const put=(t,d,f,g=1,pan=0)=>{const a=Math.round(t*sr),n=Math.round(d*sr);for(let i=0;i<n&&a+i<N;i++){const v=f(i/sr)*g;L[a+i]+=v*Math.min(1,1-pan);R[a+i]+=v*Math.min(1,1+pan)}};
const s=Math.sin,P2=Math.PI*2,hz=m=>440*2**((m-69)/12);
const kick=(t,g=.85)=>put(t,.32,x=>s(P2*(48*x+9*(1-Math.exp(-x*28))))*Math.exp(-x*11),g);
const clap=t=>{let y=0;put(t,.2,x=>{const n=rnd();y+=.45*(n-y);return(n-y)*Math.exp(-x*22)*(x<.03?.6+.4*Math.sign(s(x*600)):1)},.4)};
const hat=(t,g)=>{let y=0;put(t,.06,x=>{const n=rnd();const h=n-y;y=n;return h*Math.exp(-x*80)},g,.25)};
const knock=(t,g)=>{let y=0;put(t,.3,x=>{y+=.12*(rnd()-y);return(s(P2*128*x)+.6*s(P2*211*x)+y*3)*Math.exp(-x*24)},g)};
const bass=(t,m,d)=>{let y=0;const f=hz(m);put(t,d,x=>{const w=2*((f*x)%1)-1;y+=(.05+.16*Math.exp(-x*12))*(w-y);return y*Math.min(1,x*200)*Math.min(1,(d-x)*60)},.55)};
const org=(t,m,d,g=.085)=>{const f=hz(m);put(t,d,x=>(s(P2*f*x)+.55*s(P2*2*f*x)+.3*s(P2*3*f*x)+.16*s(P2*4*f*x))*(1+.12*s(P2*6*x))*Math.min(1,x*120)*Math.exp(-x*3.2)*Math.min(1,(d-x)*60),g,-.2)};
const lead=(ns,g=.13)=>{let ph=0,f=hz(ns[0][1]);const t0=ns[0][0],e=ns.at(-1);let j=0;put(t0,e[0]+e[2]-t0,x=>{while(ns[j+1]&&x+t0>=ns[j+1][0])j++;f+=(hz(ns[j][1])-f)*.0011;ph+=f*(1+.014*s(P2*5.6*x))/sr;const u=x+t0-ns[j][0];return(s(P2*ph)+.18*s(P2*2*ph))*Math.min(1,x*20)*(u<ns[j][2]?1:Math.exp(-(u-ns[j][2])*30))},g,.15)};
// intro: viento, zumbido y los cuatro golpes de la serie
let w=0;put(0,2,x=>{w+=.02*(rnd()-w);return w*4*(.5+.4*s(x*2.2))*Math.min(1,x*2)},.35);put(0,2,x=>(s(P2*55*x)+.5*s(P2*58.3*x))*Math.min(1,x*2),.12);
[1,1.25,1.5,1.75].forEach(t=>knock(t,.55));
// baile: la menor, 6 compases
const CH=[[45,[57,60,64]],[45,[57,60,64]],[41,[57,60,65]],[40,[56,59,64]],[45,[57,60,64]],[40,[56,59,62]]];
CH.forEach(([b,c],k)=>{const t=2+k*2;for(let i=0;i<4;i++){kick(t+i*.5);if(i%2)clap(t+i*.5);hat(t+i*.5+.25,.16);if(k>1){hat(t+i*.5+.125,.06);hat(t+i*.5+.375,.06)}c.forEach(m=>org(t+i*.5+.25,m+12,.22))}
 [0,.5,.75,1.25,1.5,1.75].forEach((q,i)=>bass(t+q,b-12+(i==2||i==4?12:0),.22))});
const mel=[[0,69,.2],[.25,72,.2],[.5,76,.45],[1,75,.2],[1.25,76,.2],[1.5,72,.4],[2,69,.2],[2.25,72,.2],[2.5,76,.2],[2.75,79,.2],[3,77,.45],[3.5,76,.4]];
lead(mel.map(([t,m,d])=>[t+4,m,d]));lead([[8,77,.45],[8.5,76,.2],[8.75,74,.2],[9,72,.45],[9.5,71,.4]].map(q=>q));lead(mel.map(([t,m,d])=>[t+10,m,d]),.15);
[13.5,13.75].forEach(t=>clap(t));
// corte y susto
kick(14,.9);put(14,1,x=>s(P2*46*x)*.5*Math.min(1,x*4),.18);let z=0;put(14.95,1.05,x=>{const e=Math.min(1,x*60)*Math.exp(-x*2.6);z+=.3*(rnd()-z);return([523,554,740,784,1108].reduce((a,f)=>a+s(P2*f*x*(1+.006*s(38*x))),0)*.2+z*.4)*e},.34);kick(15,1);
for(let i=0;i<900;i++){const k=i/900;L[N-1-i]*=k;R[N-1-i]*=k}
let mx=0,clip=0;for(let i=0;i<N;i++){L[i]=Math.tanh(L[i]*.9);R[i]=Math.tanh(R[i]*.9);mx=Math.max(mx,Math.abs(L[i]),Math.abs(R[i]))}
const o=Buffer.alloc(44+N*4);o.write('RIFF');o.writeUInt32LE(36+N*4,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(2,22);o.writeUInt32LE(sr,24);o.writeUInt32LE(sr*4,28);o.writeUInt16LE(4,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){o.writeInt16LE(L[i]*31000,44+i*4);o.writeInt16LE(R[i]*31000,46+i*4)}fs.writeFileSync(process.argv[2],o);console.log('pico',mx.toFixed(3));
