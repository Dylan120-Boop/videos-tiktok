// node capa.js tira <salida.jpg> <base.mkv> <seg>...   |   node capa.js cuadros <carpeta> [desde] [hasta]   (cuadros sueltos para rehacer un tramo)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=__dirname,tipos={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':tipos[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{const [,,modo,sal,...resto]=process.argv;await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();
const abre=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://127.0.0.1:${srv.address().port}/capa.html`);await p.waitForFunction('window.ready');return p};
if(modo==='tira'){const p=await abre(),base=resto[0],ts=resto.slice(1).map(Number),tmp=fs.mkdtempSync('/tmp/capa-');let n=0;
 for(const t of ts){await p.evaluate(t=>render(t),t);const a=`${tmp}/c.png`,o=`${tmp}/${String(n++).padStart(3,'0')}.jpg`;await p.screenshot({path:a,omitBackground:true});
  execFileSync('ffmpeg',['-v','error','-y','-ss',String(t),'-i',base,'-i',a,'-filter_complex','overlay','-frames:v','1','-q:v','3',o])}
 const W=+process.env.ANCHO||300,c=Math.min(n,+process.env.COLS||6);execFileSync('ffmpeg',['-v','error','-y','-i',tmp+'/%03d.jpg','-vf',`scale=${W}:-1,tile=${c}x${Math.ceil(n/c)}`,'-frames:v','1',sal])}
else{fs.mkdirSync(sal,{recursive:true});const ps=await Promise.all([...Array(4)].map(abre)),N=Math.min(Math.round(await ps[0].evaluate('TOTAL')*30),resto[1]?+resto[1]:1e9);let nx=+resto[0]||0;
 await Promise.all(ps.map(async p=>{for(;;){const n=nx++;if(n>=N)return;await p.evaluate(t=>render(t),n/30);await p.screenshot({path:`${sal}/${String(n).padStart(5,'0')}.png`,omitBackground:true})}}));console.log(N,'cuadros')}
await b.close();srv.close()})();
