// ===== calidad 2: se activa con  const CALIDAD=2;  en escenas.js (ver LEEME, "Calidad") =====
// 1) movimiento: codos y rodillas que doblan solos, resortes en todas las articulaciones, pelo y bufanda que siguen al cuerpo
// 2) imagen: luz que rebota entre superficies, sombra de contacto, fondo fuera de foco y reflejos suaves
// por personaje: p.codo=[a,b] fija los codos, p.rodilla=[a,b] las rodillas, p.seco=1 quita los resortes
const articula=p=>{if(p.art)return;p.art=1;const{o}=p;
 p.antes=p.arms.map(a=>{const m=a.children[0],mat=m.material;m.visible=false;box(a,.27,.34,.3,mat,0,-.02,0,.06);const e=grp(a,0,-.13,0);const c=cyl(e,.142,.142,.262,mat,0,0,0,18);c.rotation.z=Math.PI/2;box(e,.266,.25,.296,mat,0,-.09,0,.045);a.children.slice().forEach(h=>{if(h!==m&&h!==e&&h.position.y<-.2){a.remove(h);h.position.y+=.13;e.add(h)}});return e});
 p.pant=p.legs.map(({l,m,f})=>{if(!m.visible)return null;const mat=m.children[0].material;m.visible=false;const t=box(l,.29,1,.3,mat,0,-.5,0,.05),k=grp(l,0,0,0),c=cyl(k,.148,.148,.282,mat,0,0,0,18);c.rotation.z=Math.PI/2;const s=box(k,.285,1,.292,mat,0,-.5,0,.05);l.remove(f);k.add(f);return{t,k,s,f}});
 const pon=L=>p.pant.forEach((q,i)=>{if(!q)return;const h=L/2;q.t.scale.y=h;q.t.position.y=-h/2;q.k.position.y=-h;q.s.scale.y=h;q.s.position.y=-h/2;q.f.position.y=-h+.08});
 const v=p.setLeg;p.setLeg=L=>{v(L);pon(L)};pon(p.leg);
 if(p.pelo){const u=p.viento={value:new T.Vector3()};p.pelo.material.onBeforeCompile=s=>{s.uniforms.uV=u;s.vertexShader='uniform vec3 uV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ca=clamp(.6-position.y,0.,1.2);float pu=clamp(position.y-.66,0.,.4);transformed.xz+=uV.xy*(ca*ca*1.15+pu*.9);transformed.y+=uV.z*(ca*ca*.5+pu*.6);')}}};
const CANAL=p=>{const L=[];[p.arms[0],p.arms[1],p.up,p.head].forEach((n,k)=>['x','y','z'].forEach(e=>L.push([n.rotation,e,k<2?0:1])));p.legs.forEach(q=>['x','z'].forEach(e=>L.push([q.l.rotation,e,0])));L.push([p.g.rotation,'y',2]);return L};
const calidad=r=>{
 const DT=1/60,RES=[[24,.62],[17,.7],[19,.85]];let n=0,X=[];
 const paso=(q,x0,w,z)=>{const a=w*w*(x0-q.x)-2*z*w*q.v;q.v+=a*DT;q.x+=q.v*DT};
 const V3=new T.Vector3();
 const crea=p=>{articula(p);const c=CANAL(p);return{p,c,q:c.map(([o,e])=>({x:o[e],v:0,r:o[e]})),co:[0,1].map(()=>({x:-.2,v:0})),ro:[0,1].map(()=>({x:0,v:0})),pe:[0,1,2].map(()=>({x:0,v:0})),ca:null,ve:new T.Vector3(),f:Math.random?X.length*1.7:0,es:p.up.scale.clone()}};
 // crudo: lo que pide la escena; los resortes se aplican encima y se quitan antes del paso siguiente
 const crudo=()=>X.forEach(a=>{a.c.forEach(([o,e],i)=>o[e]=a.q[i].r);a.p.up.scale.copy(a.es);if(a.p.cola)a.p.cola.rotation.set(0,0,0)});
 const sim=(f,t)=>{crudo();f(t);VIVOS.forEach(p=>{if(!X.some(a=>a.p===p))X.push(crea(p))});X.forEach(a=>{const{p}=a,F=a.f,hab=p.hab;a.es.copy(p.up.scale);
  a.c.forEach(([o,e,k],i)=>{const q=a.q[i];q.r=o[e];let m=q.r;if(!p.quieto){if(i==2||i==5)m+=.022*Math.sin(t*1.9+F+i);if(i==0||i==3)m+=.025*Math.sin(t*1.5+F*2+i)-(hab&&q.r>-1.1?.16*Math.max(0,Math.sin(t*5.3+i*1.1+F)):0);if(i==8)m+=.018*Math.sin(t*1.15+F);if(i==9)m+=hab?.045*Math.sin(t*7.1+F):.012*Math.sin(t*.9+F);if(i==10)m+=.05*Math.sin(t*.7+F*3)}
   if(p.seco||Math.abs(m-q.x)>4){q.x=m;q.v=0}else paso(q,m,...RES[k])});
  const rx=[a.q[0],a.q[3]];a.co.forEach((c,i)=>{const s=rx[i].x;const m=p.codo?-p.codo[i]:-(.07+.38*ss(-s,.2,1.5)+.22*ss(Math.abs(rx[i].v),1,6));paso(c,m,20,.5)});
  const lx=[a.q[12],a.q[14]];a.ro.forEach((c,i)=>{const s=lx[i].r,w=lx[i].v;const m=p.rodilla?p.rodilla[i]:s<-1.05?1.3:Math.max(0,s)*.9+Math.max(0,-w)*.11*(Math.abs(s)<.7?1:0);paso(c,Math.min(1.5,m),26,.8)});
  p.head.getWorldPosition(V3);if(!a.ca)a.ca=V3.clone();const vx=cl((V3.x-a.ca.x)/DT,-4,4),vy=cl((V3.y-a.ca.y)/DT,-4,4),vz=cl((V3.z-a.ca.z)/DT,-4,4);a.ca.copy(V3);const g=p.g.rotation.y,w=a.q[15].v+a.q[10].v,cx=vx*Math.cos(g)-vz*Math.sin(g),cz=vx*Math.sin(g)+vz*Math.cos(g);
  paso(a.pe[0],cl(-cx*.2-a.q[11].v*.06-w*.05+.02*Math.sin(t*2.1+F),-.5,.5),13,.35);paso(a.pe[1],cl(-cz*.2+a.q[9].v*.05+.012*Math.sin(t*1.7+F),-.3,.3),13,.35);paso(a.pe[2],cl(-vy*.16,-.35,.35),15,.4)})};
 const aplica=()=>X.forEach(a=>{const{p}=a;a.c.forEach(([o,e],i)=>o[e]=a.q[i].x);p.antes.forEach((e,i)=>e.rotation.x=a.co[i].x);p.pant.forEach((k,i)=>{if(k)k.k.rotation.x=a.ro[i].x});if(p.viento)p.viento.value.set(a.pe[0].x,a.pe[1].x,a.pe[2].x);if(p.cola){p.cola.rotation.z=a.pe[0].x*1.6;p.cola.rotation.x=-.05-Math.max(-.05,-a.pe[1].x)*1.8+Math.min(0,a.pe[2].x)*-1.2}if(p.falda)p.falda.rotation.z=-a.pe[0].x*.35;const e=cl(a.pe[2].x*-.35,-.09,.09);p.up.scale.y*=1+e;p.up.scale.x*=1-e*.6;p.up.scale.z*=1-e*.6});
 // ---- imagen ----
 const env=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
 const prof=new T.DepthTexture(W,H);const A=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4,depthTexture:prof});const B=new T.WebGLRenderTarget(W/2,H/2,{type:T.HalfFloatType,depthBuffer:false});
 const oc=new T.OrthographicCamera(-1,1,1,-1,0,1),pl2=new T.Mesh(new T.PlaneGeometry(2,2)),es=new T.Scene();pl2.frustumCulled=false;es.add(pl2);
 const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const U={tC:{value:A.texture},tD:{value:prof},tB:{value:B.texture},iP:{value:new T.Matrix4()},P:{value:new T.Matrix4()},nf:{value:new T.Vector2()},foco:{value:4},borr:{value:1},ao:{value:1},px:{value:new T.Vector2(1/W,1/H)}};
 const fn='uniform sampler2D tC,tD,tB;uniform mat4 iP,P;uniform vec2 nf,px;uniform float foco,borr,ao;varying vec2 u;vec3 pv(vec2 q){float d=texture2D(tD,q).x;vec4 v=iP*vec4(q*2.-1.,d*2.-1.,1.);return v.xyz/v.w;}\n';
 const mA=new T.ShaderMaterial({uniforms:U,vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:fn+`void main(){vec3 p=pv(u);if(-p.z>60.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec3 dx1=pv(u+vec2(px.x*1.5,0.))-p,dx2=p-pv(u-vec2(px.x*1.5,0.)),dy1=pv(u+vec2(0.,px.y*1.5))-p,dy2=p-pv(u-vec2(0.,px.y*1.5));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
 float R=.55,rr=R*P[1][1]*.5/-p.z;rr=min(rr,.16);float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;vec3 c=vec3(0.);
 for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,a=g+float(i)*2.39996;vec2 q=u+vec2(cos(a)*px.x/px.y,sin(a))*rr*f;vec3 d=pv(q)-p;float l=length(d)+1e-4;float h=max(0.,dot(n,d/l)-.09)*smoothstep(R*1.6,R*.3,l);o+=h;c+=min(texture2D(tC,q).rgb,vec3(1.6))*h;}
 gl_FragColor=vec4(c/14.,1.-o/14.);}`});
 const mC=new T.ShaderMaterial({uniforms:U,vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:fn+`
 vec3 luz(vec2 q){vec3 c=min(texture2D(tC,q).rgb,vec3(6.));return c;}
 void main(){float z=-pv(u).z;vec4 b=vec4(0.);float s=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 q=u+(vec2(float(i),float(j))+.5)*px*2.;float k=exp(-abs(-pv(q).z-z)*6./max(1.,z*.3))+1e-4;b+=texture2D(tB,q)*k;s+=k;}b/=s;
 float lim=foco+1.1,co=clamp((z-lim)/(z+.001)*1.5,0.,1.)*borr;vec3 c=texture2D(tC,u).rgb;
 if(co>.03){vec3 m=c;float w=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996+1.,f=sqrt((float(i)+.5)/22.);vec2 q=u+vec2(cos(a)*px.x,sin(a)*px.y)*f*co*12.;float zq=-pv(q).z;float k=smoothstep(lim-.2,lim+.5,zq);vec3 t=luz(q);m+=t*k;w+=k;}c=m/w;}
 float q=mix(1.,pow(clamp(b.a,0.,1.),2.7),ao);c=c*mix(vec3(q),vec3(1.),.18*(1.-q)*vec3(1.1,.7,1.))+b.rgb*c*1.9*ao;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*gl_FragColor.rgb*(3.-2.*gl_FragColor.rgb),.34);}`});
 return{toma:s=>{n=0;X=[];if(!s.environment){s.environment=env;s.environmentIntensity=.25;s.traverse(o=>{if(o.isHemisphereLight)o.intensity*=.5;if(o.isDirectionalLight&&o.castShadow&&claro()&&!s.luzFija){const q=o.target.position;o.position.x=q.x+(o.position.x-q.x)*1.45;o.position.z=q.z+(o.position.z-q.z)*.72;o.intensity*=1.08;o.color.lerp(new T.Color('#ffdca8'),.35)}})}},
  anima:(f,t)=>{const N=Math.max(0,Math.round(t/DT));if(N<n){n=0;X=[]}if(!n&&!X.length)sim(f,0);while(n<N)sim(f,++n*DT);crudo();f(t);aplica()},
  render:(s,t)=>{const k=1;cam.position.x+=.012*Math.sin(t*1.3)*k;cam.position.y+=.009*Math.sin(t*1.7+1)*k;cam.updateMatrixWorld();const over=[];s.traverseVisible(o=>{if(o.material&&o.material.depthTest===false&&!o.isSprite){o.layers.set(1);over.push(o)}});
   cam.layers.set(0);r.setRenderTarget(A);r.render(s,cam);U.P.value.copy(cam.projectionMatrix);U.iP.value.copy(cam.projectionMatrixInverse);U.foco.value=Math.max(1.2,cam.mira?cam.position.distanceTo(V3.set(...cam.mira)):4);U.borr.value=s.borroso??1;U.ao.value=s.contacto??1;
   pl2.material=mA;r.setRenderTarget(B);r.render(es,oc);pl2.material=mC;r.setRenderTarget(null);r.render(es,oc);
   if(over.length){const b=s.background;s.background=null;const ac=r.autoClear,sm=r.shadowMap.autoUpdate;r.autoClear=false;r.shadowMap.autoUpdate=false;cam.layers.set(1);r.render(s,cam);cam.layers.set(0);r.autoClear=ac;r.shadowMap.autoUpdate=sm;s.background=b}}}};

// ---- cámaras con intención (todas para pl): k acerca o aleja ----
const CAM={
 bajo:(x=0,z=.3,k=1)=>[[x+.9*k,.66,z+2.9*k],[x+.6*k,.62,z+2.4*k],[x,1.1,z],[x,1.15,z],48,1.12],              // desde el piso: alguien importante o que asusta
 alto:(x=0,z=0,k=1)=>[[x+1.2*k,4.6*k,z+4.6*k],[x+.5*k,4.1*k,z+4.1*k],[x,.5,z],[x,.6,z],44],          // desde arriba: alguien solo o chiquito
 aereo:(x=0,z=-4,k=1)=>[[x-3*k,11*k,z+13*k],[x+1*k,9.5*k,z+11*k],[x,0,z],[x,.3,z],46],               // todo el pueblo
 lado:(x=0,z=0,d=1,k=1)=>[[x+d*3.4*k,1.5,z+2.5*k],[x+d*2.9*k,1.4,z+2.3*k],[x,1.05,z],[x,1.08,z],42], // tres cuartos: dos que hablan
 hombro:(x=0,z=0,d=1)=>[[x+d*.95,1.75,z+2.5],[x+d*.75,1.68,z+2.2],[x-d*.25,1.15,z-1.2],[x-d*.25,1.15,z-1.2],40], // por encima del hombro
 cosa:(x=0,y=.5,z=.5,k=1)=>[[x+.55*k,y+.5*k,z+1.3*k],[x-.15*k,y+.32*k,z+.95*k],[x,y,z],[x,y,z],38],   // objeto de cerca
 cara:(x=0,y=1.25,z=.4)=>[[x+.6,y+.1,z+2.5],[x+.38,y+.05,z+2.05],[x,y,z],[x,y+.02,z],36],             // cara en tres cuartos
 sigue:(x0,x1,z=.3,d=2.9)=>[[x0+1.3,.95,z+d],[x1+1.0,.95,z+d],[x0+.15,.95,z],[x1+.15,.95,z],44]};     // viaja al lado del que camina
// ---- plaza con vida: pasto alto, faroles, bancas, macetas y banderines que se mueven ----
const PLAZA2=(o={})=>()=>{const q=puebClaro({tx:-3.2,...o}),s=q.s,R=rng(o.semilla||23),L=lote(s,null,.85);
 for(let i=0;i<420;i++){const x=(R()-.5)*19,z=4-R()*15;if(Math.abs(x)<2.0)continue;const h=.1+R()*.17,c=tono('#4fb13a',R,.08,.02);for(let k=0;k<3;k++)L.geo(new T.ConeGeometry(.028,h*(1+R()*.5),4),c,x+(R()-.5)*.13,h/2,z+(R()-.5)*.13,(R()-.5)*.6,0,(R()-.5)*.6)}
 for(let i=0;i<26;i++){const d=i%2?1:-1;L.geo(new T.DodecahedronGeometry(.09+R()*.1,0),tono('#d8cfc4',R,.05),d*(1.95+R()*.16),.04,3.4-i*.55,R()*3,R()*3,0)}
 [[-2.5,-.9],[2.55,-3.1],[-2.5,-6.3]].forEach(([x,z])=>{L.caja(.3,.16,.3,'#39415c',x,.08,z,.04);L.cil(.045,.06,2.3,'#39415c',x,1.2,z);L.caja(.34,.06,.34,'#39415c',x,2.36,z,.02);L.caja(.24,.3,.24,'#fff0b8',x,2.54,z,.05);L.geo(new T.ConeGeometry(.25,.2,4),'#39415c',x,2.79,z,0,PI/4)});
 [[2.55,-.7,-PI/2],[-2.6,-3.6,PI/2]].forEach(([x,z,ry])=>{const c=Math.cos(ry),n=Math.sin(ry);[0,1,2].forEach(i=>L.caja(1.3,.05,.13,'#c9803f',x+n*(i*.15-.15),.45,z+c*(i*.15-.15),.02,0,ry,0));[0,1].forEach(i=>L.caja(1.3,.12,.05,'#c9803f',x-n*.25,.66+i*.17,z-c*.25,.02,0,ry,0));[-1,1].forEach(d=>L.caja(.08,.45,.45,'#39415c',x+c*d*.5,.22,z-n*d*.5,.02,0,ry,0))});
 [[-2.15,.9],[2.2,-1.95],[-2.15,-2.2],[2.2,1.3]].forEach(([x,z],j)=>{L.cil(.2,.15,.3,'#d8683a',x,.15,z);L.cil(.22,.22,.06,'#e87f4c',x,.3,z);for(let i=0;i<7;i++){const a=i/7*6.28;L.geo(new T.SphereGeometry(.1,8,6),tono('#3fa63a',R,.06),x+Math.cos(a)*.11,.4+R()*.07,z+Math.sin(a)*.11);L.geo(new T.SphereGeometry(.05,8,6),['#ff5d8a','#ffd21f','#ffffff','#ff8a3a'][j],x+Math.cos(a+.4)*.13,.5+R()*.08,z+Math.sin(a+.4)*.13)}});L.fin();
 const B=[];if(o.banderines!==0)[[-3.1,-2.6],[-3.1,-7.2]].forEach(([x0,z],j)=>{for(let i=0;i<15;i++){const u=i/14,g=grp(s,x0+u*6.2,3.25-.55*Math.sin(u*PI)+(j?.5:0),z);const t=add(g,new T.ConeGeometry(.15,.3,3),['#ff5a7a','#ffd24a','#5ac8ff','#8fe07a','#c08aff'][i%5],0,-.16,0);t.rotation.x=PI;t.scale.z=.12;g.f=i*.6;B.push(g)}});
 const N=[[-7,10,-26,1.1],[6,12.5,-30,1.4]].map(a=>{const n=nube(s,...a);n.x0=a[0];return n});
 const M2=[0,1].map(i=>{const g=grp(s);g.al=[-1,1].map(d=>{const w=grp(g);const m=add(w,new T.CircleGeometry(.055,10),new T.MeshStandardMaterial({color:i?'#ffb020':'#ff7ac0',side:T.DoubleSide}),d*.05,0,0);m.castShadow=false;return w});return g});
 const fk=q.fk;q.fk=t=>{fk?.(t);B.forEach(g=>{g.rotation.x=.25*Math.sin(t*2.3+g.f);g.rotation.z=.08*Math.sin(t*1.7+g.f)});N.forEach((n,i)=>n.position.x=n.x0+t*(.16+.06*i));M2.forEach((g,i)=>{const a=t*.8+i*3;g.position.set((i?1.5:-1.5)+.5*Math.sin(a),.95+.25*Math.sin(t*2.1+i),-.6+.5*Math.cos(a*.7));g.rotation.y=a;g.al.forEach((w,k)=>w.rotation.y=(k?-1:1)*(.3+.9*Math.abs(Math.sin(t*13+i))))})};return q};
// ---- cuarto completo: esquina, ventana con luz, cortinas que se mueven, alfombra, cuadros y planta ----
const CUARTO2=(c='#ffd9a8',o={})=>()=>{const s=dia({i:o.noche?1.1:2.9,amb:o.noche?1.0:1.7,sun:o.noche?'#a9b4ff':'#ffe6bd',r:8});s.fog=null;s.background=new T.Color(c);const R=rng(o.semilla||6),L=lote(s,veta,.68);for(let i=0;i<15;i++)for(let j=0;j<5;j++)L.caja(.54,.1,1.98,tono(o.piso||'#c98a4e',R,.05),-3.9+i*.56,-.05,-1.6+j*2.0-(i%2)*.9,.015);L.fin();
 const K=lote(s,null,.9),z=o.zocalo||'#fff3dc';K.caja(9,.1,12,'#8a5a34',0,-.08,2,.01);K.caja(8.4,4.6,.2,c,0,2.3,-2.5,.01);K.caja(8.4,.8,.26,z,0,.4,-2.5,.01);K.caja(8.4,.08,.34,'#ffffff',0,.84,-2.5,.02);K.caja(.2,4.6,9,tono(c,rng(3),.03),-3.0,2.3,2,.01);K.caja(.26,.8,9,z,-3.0,.4,2,.01);K.caja(.34,.08,9,'#ffffff',-3.0,.84,2,.02);K.caja(8.4,.16,.3,'#ffffff',0,3.55,-2.46,.03);
 K.geo(new T.CylinderGeometry(1.5,1.5,.03,48),o.alf||'#3f8fb0',.1,.014,.35);K.geo(new T.CylinderGeometry(1.26,1.26,.034,48),'#fff3dc',.1,.015,.35);K.geo(new T.CylinderGeometry(1.14,1.14,.038,48),o.alf||'#3f8fb0',.1,.016,.35);
 const wx=o.vx??1.0;K.caja(1.36,1.5,.12,'#ffffff',wx,2.1,-2.38,.03);[[-1.05,2.35,.62,.5,'#8fd0ff'],[-1.75,1.95,.42,.52,'#ffb0c0'],[-.42,1.9,.36,.36,'#b8e59a']].forEach(([x,y,w,h,q])=>{if(Math.abs(x-wx)<.9)return;K.caja(w,h,.07,'#a8642e',x,y,-2.36,.02);K.caja(w-.11,h-.11,.08,q,x,y,-2.355,.01);K.geo(new T.ConeGeometry(w*.24,h*.34,3),'#ffffff',x,y-.05,-2.31)});
 K.cil(.17,.13,.32,'#e07a4a',-2.45,.16,-1.85);for(let i=0;i<9;i++){const a=i/9*6.28;const g=new T.SphereGeometry(.13,10,8);g.scale(.5,2.2,.25);K.geo(g,tono('#3f9f4a',R,.06),-2.45+Math.cos(a)*.16,.62+R()*.15,-1.85+Math.sin(a)*.16,Math.sin(a)*.6,-a,-Math.cos(a)*.6)}
 K.fin();box(s,1.14,1.28,.1,new T.MeshBasicMaterial({color:o.noche?'#26387e':'#c6ecff'}),wx,2.1,-2.34,.01);box(s,.06,1.28,.13,'#ffffff',wx,2.1,-2.32);box(s,1.14,.06,.13,'#ffffff',wx,2.1,-2.32);const cu=[];[-1,1].forEach(d=>{for(let i=0;i<5;i++){const g=grp(s,wx+d*(.5+i*.1),2.95,-2.2+.025*(i%2));box(g,.115,1.72,.07,i%2?(o.cort||'#ff8f6a'):tono(o.cort||'#ff8f6a',rng(4),.06),0,-.86,0,.03);g.f=i*.5+d;cu.push(g)}});const ba=cyl(s,.025,.025,1.9,'#a8642e',wx,2.99,-2.18);ba.rotation.z=PI/2;
 if(o.noche)pt(s,'#ffb86a',9,7,-1.6,2.2,-.6);else{const ray=new T.Mesh(new T.PlaneGeometry(1.5,3.4),new T.MeshBasicMaterial({map:glowT,color:'#fff0c0',transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending}));ray.position.set(wx-.5,1.35,-1.3);ray.rotation.set(.3,0,-.45);s.add(ray)}
 return{s,g:s,fk:t=>cu.forEach(g=>{g.rotation.z=.025*Math.sin(t*1.4+g.f);g.rotation.x=.05*Math.sin(t*1.1+g.f)})}};
