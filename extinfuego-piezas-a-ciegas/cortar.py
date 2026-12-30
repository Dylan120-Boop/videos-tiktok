# Corta los silencios de los clips crudos y arma base.mp4 + voz.wav + tiempos.json.
# Uso: python3 cortar.py <carpeta con los .mov> <carpeta de salida>
import subprocess,sys,json,os
RAW,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True)
A,B,C,D,E,F='b6399bcb','3f9e0e6e','fab59998','45082eb9','fbe1b5d3','3a51dc6a'
# (clip, entra, sale, zoom, foco_x, foco_y, marca)
EDL=[(A,0.00,5.32,1.0,.5,.4,'intro'),(A,5.98,7.08,1.18,.5,.42,'premio'),(A,7.68,8.9,1.0,.5,.4,''),(A,8.9,9.64,2.2,820,940,'boom'),(A,9.70,11.76,1.0,.5,.4,'cuenta'),
 (A,11.7834,17.55,1.0,.5,.45,'p1'),
 (F,0.75,4.85,1.14,.5,.42,'p2'),(F,5.9667,11.45,1.0,.5,.45,'p3'),(F,13.3,17.12,1.14,.5,.45,'p4'),
 (C,1.05,3.62,1.0,.5,.45,'p5'),(C,4.25,5.92,1.9,840,800,''),(C,6.85,7.88,1.9,160,780,'seis'),
 (E,3.45,5.95,1.0,.5,.45,'p6'),(E,7.08,7.96,1.14,.5,.42,''),
 (D,2.95,5.62,1.0,.5,.45,'p7'),(D,6.2,7.14,1.14,.5,.42,''),(D,7.82,9.45,1.0,.5,.45,''),
 (B,0.86,3.95,1.0,.5,.4,'ganador'),(B,4.78,6.25,1.0,.5,.4,''),(B,7.55,10.18,1.0,.5,.5,'bolsa'),(B,12.28,14.27,1.0,.5,.4,'remate')]
VID={'remate':10.24}   # en el remate la cámara baja al piso: se usa su cara mirando la bolsa, con el audio de la frase
FIN=2.6   # cuadro congelado para la placa final
t=0;T=[];partes=[]
for i,(c,a,b,z,fx,fy,m) in enumerate(EDL):
    a=round(a*30)/30;b=round(b*30)/30;d=b-a;p=f'{OUT}/s{i:02d}.mkv'
    w,h=round(1080/z/2)*2,round(1920/z/2)*2
    if fx>1:x,y=min(max(round(fx-w/2),0),1080-w),min(max(round(fy-h*.42),0),1920-h)   # foco dado como punto (la cara)
    else:x,y=round((1080-w)*fx),round((1920-h)*fy)
    vf=f'crop={w}:{h}:{x}:{y},scale=1080:1920:flags=lanczos,eq=contrast=1.05:saturation=1.12:brightness=0.01,fps=30'
    if m=='remate':vf="scale=w='2*trunc(540*(1+0.07*t))':h='2*trunc(960*(1+0.07*t))':eval=frame,crop=1080:1920,hue=s=0,eq=contrast=1.12,fps=30"   # blanco y negro con zoom lento
    af=f'afade=t=in:d=0.02,afade=t=out:st={d-.03:.3f}:d=0.03'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{VID.get(m,a):.4f}','-t',f'{d:.4f}','-i',f'{RAW}/{c}-1230.mov','-ss',f'{a:.4f}','-t',f'{d:.4f}','-i',f'{RAW}/{c}-1230.mov','-map','0:v','-map','1:a','-vf',vf,'-af',af,'-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','-c:a','pcm_s16le','-ar','44100','-ac','2',p],check=True)
    T.append(dict(clip=c,a=a,b=b,t=round(t,4),m=m));t+=d;partes.append(p)
open(f'{OUT}/l.txt','w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in partes))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{OUT}/l.txt','-vf',f'tpad=stop_mode=clone:stop_duration={FIN}','-af',f'apad=pad_dur={FIN}','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','-c:a','pcm_s16le',f'{OUT}/base.mkv'],check=True)
json.dump(dict(segs=T,voz=round(t,4),total=round(t+FIN,4)),open(f'{OUT}/tiempos.json','w'),indent=1)
print('voz',round(t,2),'total',round(t+FIN,2))
