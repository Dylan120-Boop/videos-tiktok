// node motor/alinea.mjs episodio transcripcion.json [guion.txt]
// Ajusta las escenas y sonidos de un episodio ya hecho a una voz nueva. Lee los tiempos de palabras de la voz nueva
// ([{text,start,end}] o [[palabra,ini,fin]]) y escribe tiktok/<episodio>/{w,dur,warp}.json. Con guion.txt, los subtítulos usan la ortografía del guion.
import fs from 'fs';const[e,f,g]=process.argv.slice(2);
const N=t=>t.normalize('NFD').replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
let n=JSON.parse(fs.readFileSync(f));n=(n.words||n).map(w=>Array.isArray(w)?w:[w.text??w.word,w.start,w.end]).filter(w=>N(w[0]));
// pares de la subsecuencia común más larga
const lcs=(a,b)=>{const L=a.map(()=>new Uint16Array(b.length+1));L.push(new Uint16Array(b.length+1));for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]==b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);const r=[];let i=0,j=0;while(i<a.length&&j<b.length){if(a[i]==b[j])r.push([i++,j++]);else if(L[i+1][j]>=L[i][j+1])i++;else j++}return r};
if(g){const G=fs.readFileSync(g,'utf8').replace(/\[[^\]]*\]/g,' ').replace(/["«»“”]/g,'').split(/\s+/).filter(N);const p=lcs(G.map(N),n.map(w=>N(w[0])));console.log('guion',G.length,'palabras; oídas igual',p.length);const mal=G.map((w,i)=>[w,i]).filter(([,i])=>!p.some(q=>q[0]==i));if(mal.length)console.log('revisar:',mal.map(x=>x[0]).join(' '));
 // las que no coinciden se reparten entre sus vecinas
 const R=G.map(w=>[w,null,null]);p.forEach(([i,j])=>{R[i][1]=n[j][1];R[i][2]=n[j][2]});for(let i=0;i<R.length;i++)if(R[i][1]===null){let k=i;while(k<R.length&&R[k][1]===null)k++;const a=i?R[i-1][2]:0,b=k<R.length?R[k][1]:n.at(-1)[2],d=(b-a)/(k-i);for(let q=i;q<k;q++){R[q][1]=a+d*(q-i);R[q][2]=a+d*(q-i+1)}}n=R}
const o=JSON.parse(fs.readFileSync(e+'/w.json')),d0=JSON.parse(fs.readFileSync(e+'/dur.json')).dur;const P=lcs(o.map(w=>N(w[0])),n.map(w=>N(w[0])));
const fin=n.at(-1)[2]+(d0-o.at(-1)[2]);const A=[[0,0]];// frase agregada antes de una toma (dos palabras o más, al empezar una oración): la toma empieza con la frase agregada y se vuelve a ajustar poco a poco
let libre=null,ant=-1;for(const[i,j]of P){let a=[n[j][1],o[i][1]];const u=A.at(-1);if(j-ant>2&&ant>=0&&/[.?!]$/.test(n[ant][0])){a=[n[ant+1][1],o[i][1]];ant=j;if(a[0]-u[0]>.05&&a[1]-u[1]>.05){A.push(a);libre=a}continue}ant=j;if(libre){if((a[0]-libre[0])/(a[1]-libre[1]||1e-9)>1.7)continue;libre=null}if(a[0]-u[0]>.12&&a[1]-u[1]>.12)A.push(a)}A.push([fin,d0]);
const v=A.slice(1).map((a,i)=>[(a[0]-A[i][0])/(a[1]-A[i][1]),A[i][0]]);console.log('ancladas',P.length,'de',o.length,'| dura',fin.toFixed(1),'antes',d0,'| tramos muy estirados:',v.filter(x=>x[0]>2.2||x[0]<.4).map(x=>x[1].toFixed(1)+'s x'+x[0].toFixed(1)).join(', ')||'ninguno');
fs.mkdirSync('tiktok/'+e,{recursive:true});const s=(k,x)=>fs.writeFileSync(`tiktok/${e}/${k}.json`,JSON.stringify(x));s('w',n.map(w=>[w[0],+w[1].toFixed(3),+w[2].toFixed(3)]));s('dur',{dur:+fin.toFixed(2)});s('warp',{WARP:A.map(a=>a.map(x=>+x.toFixed(3))),WORDS0:o,DUR0:d0});
