// usa plaza y elenco
const ESTILO='claro';const CALIDAD=2;const COLORES={};
pl(0,PLAZA2(),[[Nic,{x:-1.6,z:.3,ry:PI/2-.25}]],CAM.sigue(-1.6,1.0),(s,[n])=>(t,D)=>{n.g.position.x=-1.6+2.6*t/D;n.walk(t,8.5,.75);n.face('grin');n.look(.3,0)});
pl(2,PLAZA2(),[[Nic,{x:0,z:0}],[abu,{x:1.1,z:-.6}]],CAM.aereo(),null);
pl(4,PLAZA2(),[[Nic,{x:-.45,z:.2,ry:.5}],[alc,{x:.5,z:-.1,ry:-.5}]],CAM.bajo(0,.1,1.25),(s,[n,a])=>t=>{a.talk(t,1);a.arm(1,t>.6?-2.5:-.2,.3);n.face('o');n.look(.5,.4);n.arm(0,t>1?-1.4:0,.2)});
pl(6,CUARTO2(),[[Nic,{x:-.5,z:.2,ry:.7}],[abu,{x:.55,z:-.1,ry:.25}]],CAM.lado(0,0,1),(s,[n,a])=>t=>{n.talk(t,t<1);a.talk(t,t>=1);a.arm(0,t>1?-1.3:0,.3);n.arm(1,t<1?-.9:0,.3)});
pl(8,CUARTO2('#bfe3f5',{cort:'#ffd24a',alf:'#e0566a'}),[[Nic,{x:0,z:.3,ry:.15}]],CAM.cara(0,1.15,.3),(s,[n])=>t=>{n.face(t<.9?'flat':'open');n.brow(t<.9?0:.8);n.wide(t<.9?1:1.15);n.arm(0,t>.9?-2.3:0,.2);n.arm(1,t>.9?-2.3:0,.2)});
