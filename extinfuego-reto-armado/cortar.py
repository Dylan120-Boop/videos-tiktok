# Corta el crudo según plan.py y arma base.mkv (solo video) + tiempos.json + tiempos.js.
# Uso: python3 cortar.py <video crudo> <carpeta de salida>
import subprocess,sys,json,os
from concurrent.futures import ThreadPoolExecutor
from plan import *
RAW,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True)
COLOR='unsharp=5:5:0.5:5:5:0,eq=contrast=1.05:saturation=1.1:brightness=0.01'
def seg(i):
    m,a,b,z0,z1,foco,tipo=V[i];p=f'{OUT}/s{i:02d}.mkv'
    if tipo=='fijo':n=round(b*FPS);d=b;ent=['-ss',f'{a:.4f}','-t','0.2','-i',RAW];pre=f'trim=end_frame=1,tpad=stop_mode=clone:stop_duration={b+1},'
    elif tipo=='rapido':d=(b-a)/RAPIDO;n=round(d*FPS);ent=['-ss',f'{a:.4f}','-t',f'{b-a:.4f}','-i',RAW];pre=f'tmix=frames=3,setpts=PTS/{RAPIDO},'
    else:d=b-a;n=round(d*FPS);ent=['-ss',f'{a:.4f}','-t',f'{d+.3:.4f}','-i',RAW];pre=''
    Z=f'({z0}+{z1-z0}*min(t/{d:.4f},1))'
    x,y=('(iw-1080)/2','(ih-1920)/2') if not foco else (f'clip({foco[0]*1.5}*iw/1080-540,0,iw-1080)',f'clip({foco[1]*1.5}*ih/1920-806,0,ih-1920)')
    vf=f"{pre}fps={FPS},scale=w='2*trunc(540*{Z})':h='2*trunc(960*{Z})':eval=frame:flags=lanczos,crop=1080:1920:x='{x}':y='{y}',{COLOR},tpad=stop_mode=clone:stop_duration=1"
    subprocess.run(['ffmpeg','-v','error','-y']+ent+['-an','-vf',vf,'-frames:v',str(n),'-r',str(FPS),'-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',p],check=True)
    return n
with ThreadPoolExecutor(4) as ex:N=list(ex.map(seg,range(len(V))))
T={};f=0
for (m,a,b,z0,z1,foco,tipo),n in zip(V,N):T[m]=dict(t=round(f/FPS,4),d=round(n/FPS,4),a=a,b=b,tipo=tipo);f+=n
total=round(f/FPS,4)
voz=[dict(n=n,a=a,b=b,v=round(T[m]['t']+o,4),tempo=k,tipo=tp,db=g) for n,a,b,m,o,k,tp,g in VOZ]
open(f'{OUT}/l.txt','w').write(''.join(f"file '{os.path.abspath(OUT)}/s{i:02d}.mkv'\n" for i in range(len(V))))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{OUT}/l.txt','-c','copy',f'{OUT}/base.mkv'],check=True)
d=dict(T=T,voz=voz,total=total,rapido=RAPIDO)
json.dump(d,open(f'{OUT}/tiempos.json','w'),indent=1)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tiempos.js'),'w').write('// Lo escribe cortar.py: no editar a mano.\nconst PLAN='+json.dumps(d)+';\n')
print('total',total,'| ¡YA! en',T['r1']['t'],'| listo',T['listo']['t'],'| ganador',T['ganador']['t'],'| fin',T['fin']['t'])
for v in voz:print(f"  voz {v['n']:8s} {v['v']:6.2f} -> {v['v']+(v['b']-v['a'])/v['tempo']:6.2f}")
