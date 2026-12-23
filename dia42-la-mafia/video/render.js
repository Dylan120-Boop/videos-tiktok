// node render.js tira <salida.jpg> <seg>... | node render.js video <salida.mp4> [audio]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const root=__dirname,FPS=30,W=4;
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{const [,,mode,out,audio]=process.argv;await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/index.html`;
const b=await chromium.launch();const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&console.log('CON',m.text()));await p.goto(url);await p.waitForFunction('window.ready',null,{timeout:60000});return p};
const tmp=fs.mkdtempSync('/tmp/v40-');
if(mode==='tira'){const p=await open();const ts=process.argv.slice(4).map(Number);let n=0;for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${tmp}/${String(n++).padStart(3,'0')}.jpg`,type:'jpeg',quality:80})}
 execFileSync('ffmpeg',['-v','error','-y','-i',tmp+'/%03d.jpg','-vf','scale=216:-1,tile=12x'+Math.ceil(n/12),'-frames:v','1',out])}
else{const ps=await Promise.all([...Array(W)].map(open));const N=Math.round(await ps[0].evaluate('TOTAL')*FPS);const t0=Date.now();let nx=0;
 await Promise.all(ps.map(async p=>{for(;;){const n=nx++;if(n>=N)return;await p.evaluate(t=>render(t),n/FPS);await p.screenshot({path:`${tmp}/${String(n).padStart(5,'0')}.jpg`,type:'jpeg',quality:93})}}));
 console.log(N,'cuadros',(Date.now()-t0)/1000,'s');
 execFileSync('ffmpeg',['-v','error','-y','-framerate',FPS,'-i',tmp+'/%05d.jpg',...(audio?['-i',audio,'-c:a','aac','-b:a','192k']:[]),'-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',out].map(String))}
fs.rmSync(tmp,{recursive:true});await b.close();srv.close();function mix(a,b,k){return a+(b-a)*k}})();
