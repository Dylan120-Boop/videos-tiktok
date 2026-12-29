import json,subprocess
C=[(4.15,.15),(11.8,.3),(43.9,.35),(50.15,.1),(55.0,.3),(55.95,.5),(66.8,.4),(71.1,.2),(75.2,.35),(79.45,.5),(80.35,.4)]
W=json.load(open('cobrador1/words.json'))['words'];out=[];inb=False
sh=lambda t:t+sum(d for c,d in C if t>c-.02)
for w in W:
    t=w['text']
    if t.startswith('['):inb=True
    if not inb: out.append([t,round(sh(w['start']+.0),3),round(max(sh(w['end']-.2 if any(abs(w['end']-c)<.3 for c,_ in C) else w['end']),sh(w['start'])+.1),3)])
    if t.endswith(']'):inb=False
json.dump(out,open('cobrador1/w.json','w'),ensure_ascii=False)
D=87.28+sum(d for _,d in C)+1.1;json.dump({'dur':round(D,2)},open('cobrador1/dur.json','w'))
f=[];p=0;n=0;L=[]
for c,d in C+[(87.28,1.1)]:
    f.append(f"[0:a]atrim={p}:{c},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,apad=pad_dur={d}[a{n}]");L.append(f"[a{n}]");p=c;n+=1
subprocess.check_call(['ffmpeg','-v','error','-y','-i','cobrador1/voz.mp3','-filter_complex',';'.join(f)+';'+''.join(L)+f'concat=n={n}:v=0:a=1','-ar','44100','cobrador1/voz2.wav'])
print(D);print(' '.join(f"{a}@{b}" for a,b,c in out))
