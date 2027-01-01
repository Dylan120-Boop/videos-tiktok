// node motor/tiktok.mjs episodio: devuelve escenas.js con los cambios de texto o adornos propios de la versión de TikTok
import fs from 'fs';const e=process.argv[2];let s=fs.readFileSync(e+'/escenas.js','utf8');
const C={
 // sin gorro en el protagonista
 adios:[["const yo=(p,o={})=>gorro(","const yo=(p,o={})=>(q=>q)("],["leg:.28,casco:1,...o}","leg:.28,...o}"]],
 // Dante sale junto a su abuela cuando dice quién es
 abrazo:[["const a=abu(q.s,{x:0,z:.6});const e=edad(a,'99','#c9b0ff');","const a=abu(q.s,{x:.42,z:.6});const dz=yo(q.s,{x:-.62,z:.75});const e=edad(a,'99','#c9b0ff');"],["f(t);a.idle(t);a.face('smile');a.look(0,.05);","f(t);dz.idle(t,1);dz.talk(t,t<.5);dz.arm(0,-2.6,-.25+.25*Math.sin(t*14));a.idle(t);a.face('smile');a.look(0,.05);"],["mv([.15,1.6,5.4],[.05,1.5,4.0],[0,1.4,.4],[0,1.38,.5],ss(t,0,2),40)","mv([-.05,1.6,6.5],[-.05,1.55,5.7],[-.1,1.45,.4],[-.1,1.45,.5],ss(t,0,2),40)"]],
 // nombres escritos en pantalla
 // la manta va doblada sobre un hombro, para que no parezca poncho
 turnos:[["const capa=q=>{","const capa=q=>{const g=grp(q.up,0,.16,0);const c=grp(g,.21,.14,0),z='#3f7fd1',y='#ffe9c0';box(c,.2,.5,.05,z,0,.04,.205,.02);box(c,.2,.42,.05,z,0,.07,-.205,.02);box(c,.2,.06,.45,z,0,.3,0,.025);[-.15,-.08].forEach(h=>{box(c,.205,.03,.055,y,0,h+.02,.206,.005);box(c,.205,.03,.055,y,0,h+.05,-.206,.005)});return g};const capa0=q=>{"],["['SÁB','INÉS']","['SÁB','DANTE']"]],
 carbon:[["skin:'#d9a27c',sleeve:'#b99ad6'","skin:'#f3cbb0',sleeve:'#2fa89c'"],["'Leo...'","'Dante...'"]],
 fuego2:[["'¡LEO!','#ff5a1a',2)","'¡DANTE!','#ff5a1a',1.55)"],["'¡LEO!','#ff4a1a',2.5)","'¡DANTE!','#ff4a1a',2)"]],
 recuerdos:[["'MATEO:'","'DANTE:'"]],
 maleta:[["'#d8503a',1],[320,1,'#2fa87a',2],[470,.72,'#12a8b8',0],[620,.76,'#ffd23a',3]","'#2f62b8',1],[320,1,'#ffffff',2],[470,.72,'#e5322d',0],[620,.76,'#f2b21f',3]"],["q.fillStyle='#e8283a';q.fillRect(x-56*k,y-h*.57","q.fillStyle='#e5322d';q.fillRect(x-56*k,y-h*.57"]],
 mama:[["style:'spiky',hair:'#17131c',skin:'#f6cfae'","style:'spiky',hair:'#9a5a24',skin:'#f6cfae'"]],
 hipo:[["q.fillStyle='#4a8ad0';q.fillRect(290,355,190,50)","q.fillStyle='#e8962e';q.fillRect(290,355,190,50)"],["q.strokeStyle='#c9a24a';q.lineWidth=10;","q.strokeStyle='#f0c4a4';q.lineWidth=0.01;"]],
 devolver:[["'NICO'","'DANTE'"]],
 abuelos:[["shirt:'#ffffff',sleeve:'#ffffff',pants:'#ffffff',bufanda:0,","shirt:'#fffdf8',sleeve:'#fffdf8',pants:'#fffdf8',hair:'#17141c',skin:'#f7d3b8',iris:'#5a3a22',bufanda:0,"],["P(p,{shirt:'#ffc83a',sleeve:'#fffdf2',liso:1,pants:'#5a4a8a'","P(p,{shirt:'#e8962e',sleeve:'#e8962e',liso:1,pants:'#44506a'"],["rot('NICO'","rot('DANTE'"],["skin:'#f6cfae',sleeve:'#12a8b8',flat:1","skin:'#f7d3b8',sleeve:'#e5322d',flat:1"]],
 llegando:[["tx='NICO'","tx='DANTE'"],["papel(s,'NICO',.5,.3,'#d8362c',250)","papel(s,'DANTE',.5,.3,'#d8362c',210)"],["papel(c,'NICO',.44,.26,'#d8362c',250)","papel(c,'DANTE',.44,.26,'#d8362c',210)"]],
 casa:[["const abuJ=(p,o={})=>P(p,C.abuela({shirt:'#e88aa8',sleeve:'#e88aa8',skirt:'#5a4aa0'","const abuJ=(p,o={})=>P(p,C.abuela({shirt:'#2fa89d',sleeve:'#2fa89d',skirt:'#6a4ab0'"],["const abueJ=(p,o={})=>P(p,{shirt:'#4a8ad0',sleeve:'#4a8ad0'","const abueJ=(p,o={})=>P(p,{shirt:'#e8962f',sleeve:'#e8962f'"]],
 uvas:[["sph(q.head,.13,'#f6cfae'","sph(q.head,.13,'#f7d3b8'"]],
 puerta:[["skin:'#f3c8a6',sleeve:'#1fb5b0'","skin:'#f7d3b8',sleeve:'#e5322d'"],["skin:'#f3c8a6',sleeve:'#1fb5b0'","skin:'#f7d3b8',sleeve:'#e5322d'"]],
 salud:[["box(n.head,.74,.2,.66,'#d8405a',0,.56,0,.08)","box(n.head,.98,.26,.9,'#d8405a',0,.6,0,.1)"]],
 // la voz de la chancla dice Dante
 chancla:[["const DES='#f6cfae';const ND=(p,o={})=>Nic(p,{shoe:DES,...o});","const DES='#f7d3b8';const ND=(p,o={})=>{const q=Nic(p,o);q.legs.forEach(l=>l.f.traverse(e=>{if(e.isMesh)e.material=new T.MeshStandardMaterial({color:DES,roughness:.6})}));return q};"],["SI('porque nico'","SI('porque dante'"],["SI('nico bano'","SI('dante bano'"],["SI('nico quiso'","SI('dante quiso'"],["SI('a nico le cayo'","SI('a dante le cayo'"],["SI('nico me recogio'","SI('dante me recogio'"]],
 // sin capa: Dante va siempre con la misma ropa
 medias:[["return q};","if(q.capa)q.capa.visible=false;return q};"]],
};
for(const[a,b]of C[e]||[]){if(!s.includes(a))throw new Error(e+': no encuentro '+a);s=s.replace(a,b)}
// en los primeros planos de la mano de Dante, su piel y su manga roja
s=s.replace(/skin:'#(e6a980',sleeve:'#2fa89c|f0b890',sleeve:'#ffe9b8|d99a6c',sleeve:'#ffc93a|e0a878',sleeve:'#ffd24a)'(?=,flat:1|\}\))/g,"skin:'#f7d3b8',sleeve:'#e5322d'");
if(e=='turnos')s=s.replaceAll('#d8405a','#3f7fd1').replaceAll('#e85a70','#5a9ae0');
process.stdout.write(s);
