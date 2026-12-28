// Pone otra voz a un episodio ya hecho, sin tocar sus escenas.
// uso: node motor/mivoz.mjs llama audio.m4a palabras.json   -> crea llama-voz/ lista para mezclar y grabar
// palabras.json: [["En",0.0,0.16],...] de la voz nueva. Cada toma, golpe y sonido se mueve a la palabra que le toca.
import fs from 'fs';import{execFileSync as X}from'child_process';
const[e,au,pj]=process.argv.slice(2),n=e+'-voz';fs.mkdirSync(n,{recursive:true});const N=t=>t.normalize('NFD').replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
const A=JSON.parse(fs.readFileSync(e+'/w.json')),B=JSON.parse(fs.readFileSync(pj)),d0=JSON.parse(fs.readFileSync(e+'/dur.json')).dur;
X('ffmpeg',['-v','error','-y','-i',au,'-ac','1','-ar','44100','-af','highpass=f=80,afftdn=nr=10','-b:a','192k',n+'/voz.mp3']);
const L=(a,b)=>{a=N(a);b=N(b);if(a===b)return 0;const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const q=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]!==b[j-1]));p=q}}return m[b.length]/Math.max(a.length,b.length,1)};
const I=A.length,J=B.length,C=[...Array(I+1)].map((_,i)=>[...Array(J+1)].map((_,j)=>i&&j?0:(i+j)*.7));
for(let i=1;i<=I;i++)for(let j=1;j<=J;j++)C[i][j]=Math.min(C[i-1][j-1]+1.4*L(A[i-1][0],B[j-1][0]),C[i-1][j]+.7,C[i][j-1]+.7);
const P=[];for(let i=I,j=J;i&&j;){const l=L(A[i-1][0],B[j-1][0]);if(Math.abs(C[i][j]-(C[i-1][j-1]+1.4*l))<1e-9){if(l<.4)P.push([i-1,j-1]);i--;j--}else if(Math.abs(C[i][j]-(C[i-1][j]+.7))<1e-9)i--;else j--}P.reverse();
const cola=Math.max(.6,d0-A.at(-1)[2]),dur=Math.round((B.at(-1)[2]+cola)*30)/30;const de=[0],a=[0];
for(const[i,j]of P){if(A[i][1]>de.at(-1)+.12&&B[j][1]>a.at(-1)+.05){de.push(A[i][1]);a.push(B[j][1])}}de.push(d0);a.push(dur);
fs.writeFileSync(n+'/mapa.json',JSON.stringify({de,a,dur,dur0:d0,palabras:B}));fs.writeFileSync(n+'/dur.json',JSON.stringify({dur}));for(const f of['w.json','escenas.js'])fs.copyFileSync(e+'/'+f,n+'/'+f);
fs.writeFileSync(n+'/audio.mjs',fs.readFileSync(e+'/audio.mjs','utf8').replaceAll(`'${e}/dur.json'`,`'${e}/dur.json' `).replaceAll(`'${e}/mus`,`'${n}/mus`).replaceAll(`'${e}/fx`,`'${n}/fx`));
console.log('palabras',I,J,'coinciden',P.length,'faltan:',A.filter((_,i)=>!P.some(p=>p[0]==i)).map(w=>w[0]).join(' ')||'ninguna','| duración',d0,'->',dur);
