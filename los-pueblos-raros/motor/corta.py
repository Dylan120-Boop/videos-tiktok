# python3 motor/corta.py voz_original.mp3 palabras.json carpeta [pausa=.3]: acorta las pausas largas y deja voz.mp3, w.json y dur.json
import json,sys,subprocess,re
src,wj,d=sys.argv[1:4];mx=float(sys.argv[4]) if len(sys.argv)>4 else .3
W=json.load(open(wj));W=W.get('words',W) if isinstance(W,dict) else W
W=[w for w in W if w.get('type','word')=='word']
seg=[];a=0;q=0;out=[]
for i,w in enumerate(W):
    if i:
        g=w['start']-W[i-1]['end']
        if g>mx:
            c=W[i-1]['end']+mx*.6;b=w['start']-mx*.4
            seg.append((a,c));q+=b-c;a=b
    out.append([re.sub(r'["“”]','',w['text']),round(w['start']-q,3),round(w['end']-q,3)])
fin=W[-1]['end']+.25;seg.append((a,fin))
f=''.join(f"[0:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={y-x-.012:.3f}:d=0.012[a{i}];" for i,(x,y) in enumerate(seg))+''.join(f'[a{i}]' for i in range(len(seg)))+f'concat=n={len(seg)}:v=0:a=1'
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',f,'-b:a','160k',d+'/voz.mp3'],check=True)
json.dump(out,open(d+'/w.json','w'),ensure_ascii=False);json.dump({'dur':round(out[-1][2]+.9,1)},open(d+'/dur.json','w'));print(len(seg),out[-1],json.load(open(d+'/dur.json')))
