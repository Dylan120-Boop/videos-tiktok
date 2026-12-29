const{chromium}=require('playwright'),fs=require('fs');
const L=process.argv.slice(2);(async()=>{const b=await chromium.launch();let out='';
await Promise.all([0,1,2].map(async()=>{while(L.length){const path=L.shift();const c=await b.newContext({viewport:{width:1100,height:1000}}),p=await c.newPage();try{await p.goto('https://www.tiktok.com/@'+path,{waitUntil:'domcontentloaded',timeout:40000});
const i=await p.evaluate(()=>{const s=JSON.parse(document.querySelector('#__UNIVERSAL_DATA_FOR_REHYDRATION__').textContent).__DEFAULT_SCOPE__['webapp.video-detail'].itemInfo.itemStruct;return{v:s.stats.playCount,d:s.video.duration,cov:s.video.cover,id:s.id,su:(s.video.subtitleInfos||[]).map(x=>[x.LanguageCodeName,x.Url,x.Source]),t:s.desc}});
const u=(i.su.find(x=>x[2]=='ASR')||i.su[0]||[])[1];let t='SIN SUBTITULOS';if(u){const q=await c.request.get(u,{headers:{referer:'https://www.tiktok.com/'}});t=(await q.text()).split('\n').filter(l=>l.trim()&&!/WEBVTT/.test(l)).map(l=>/-->/.test(l)?'['+l.slice(3,8)+']':l).join(' ')}
out+=`\n## ${path} ${i.v} v ${i.d}s\n${t.slice(0,4200)}\n`;
const im=await c.request.get(i.cov,{headers:{referer:'https://www.tiktok.com/'}});fs.writeFileSync('/tmp/viral/'+i.id+'.jpg',await im.body());
await p.waitForTimeout(6000);const e=await p.evaluate(()=>{const v=document.querySelector('video');return v&&{r:v.readyState,w:v.videoWidth,t:v.currentTime,err:v.error&&v.error.message}});console.log(path,JSON.stringify(e))}catch(e){console.log(path,e.message.slice(0,150))}await c.close()}}));
fs.writeFileSync('/tmp/viral/textos.txt',out);await b.close()})()
