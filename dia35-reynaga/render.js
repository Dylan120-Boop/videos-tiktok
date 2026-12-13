// node render.js [outdir] [workers] [t1,t2,... para fotos de prueba]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [out='frames',wk='4',stills]=process.argv.slice(2);const W=+wk,FPS=30;
const CFG=JSON.parse(fs.readFileSync(__dirname+'/cfg.json'));const SEG=JSON.parse(fs.readFileSync(__dirname+'/seg.json'));
fs.mkdirSync(out,{recursive:true});
async function open(b){const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.error('ERR',e.message));
  await p.goto('http://localhost:8765/video.html');
  await p.evaluate(([c,s])=>{window.CFG=c;window.SEG=s;applyCfg()},[CFG,SEG]);
  await p.evaluate(()=>document.fonts.ready);
  for(let i=0;i<100&&!(await p.evaluate(()=>ready()));i++)await p.waitForTimeout(200);
  await p.waitForTimeout(1500);return p}
(async()=>{const b=await chromium.launch();
 if(stills){const p=await open(b);for(const t of stills.split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.waitForTimeout(150);await p.screenshot({path:`${out}/t${t}.jpg`,type:'jpeg',quality:80})}await b.close();return}
 const p0=await open(b);const END=await p0.evaluate(()=>render(0));await p0.close();const N=Math.ceil(END*FPS);
 await Promise.all([...Array(W)].map(async(_,w)=>{const p=await open(b);
   for(let f=w;f<N;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:90})}}));
 await b.close();fs.writeFileSync(out+'/dur.txt',String(END));console.log('frames',N,'dur',END)})();
