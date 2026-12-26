// uso: npm i && npm run perfil   (genera ../perfil-*.png de 1080x1080 y ../banner-youtube.jpg de 2560x1440)
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});const f=fs.readFileSync(path.join(__dirname,'node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2')).toString('base64');
await p.setContent(`<style>@font-face{font-family:Baloo;src:url(data:font/woff2;base64,${f})}</style><body>`);await p.addScriptTag({path:path.join(__dirname,'perfil.js')});
for(const n of['visita','nico']){const g=path.join(__dirname,n+'.2x.png');fs.writeFileSync(g,Buffer.from(await p.evaluate(n=>foto(n),n),'base64'));
execFileSync('ffmpeg',['-v','error','-y','-i',g,'-vf','scale=1080:1080:flags=lanczos,format=rgb24',path.join(__dirname,`../perfil-${n}.png`)]);fs.unlinkSync(g)}
fs.writeFileSync(path.join(__dirname,'../banner-youtube.jpg'),Buffer.from(await p.evaluate(()=>banner()),'base64'));
await b.close()})()
