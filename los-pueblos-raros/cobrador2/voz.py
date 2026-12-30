# agrega silencios a la voz y corre los tiempos de las palabras; los inicios de frase se ajustan al silencio real
import json,subprocess,re
A='cobrador2/';DUR=69.92;FIN=1.2
C=[(6.40,.5),(7.03,.35),(10.16,.7),(13.45,.35),(16.56,.5),(18.76,.6),(20.2,.2),(26.27,.4),(28.52,.15),(32.0,.9),(36.9,.4),(37.7,.3),(38.33,.35),(39.0,.4),(39.93,.3),(42.68,.3),(46.98,.3),(48.03,.5),(51.18,1.6),(52.45,.3),(54.43,.6),(55.86,.9),(56.89,.2),(59.37,.9),(60.7,.5),(61.83,.5),(62.95,.7),(63.83,.1)]
r=subprocess.run(['ffmpeg','-hide_banner','-i',A+'voz_orig.mp3','-af','silencedetect=n=-38dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
S=list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]))
J=json.load(open(A+'words.json'));W=J['words'] if isinstance(J,dict) else J
sh=lambda t:t+sum(d for c,d in C if t>=c-.001)
W=[w for w in W if not w['text'].startswith('[')];out=[]
for i,w in enumerate(W):
    s,e=w['start'],w['end']
    if i and re.search(r'[.,:!?]$',W[i-1]['text']):
        q=min(S,key=lambda q:abs(q[1]-s))
        if abs(q[1]-s)<.36:s=q[1]-.02
    for a,b in S:
        if a>s+.05 and a<e and e<b+.4:e=a+.03
    out.append([w['text'],round(sh(s),3),round(max(sh(s)+.08,sh(min(e,DUR))if not any(s<c<=e for c,_ in C) else sh(s)+e-s),3)])
for a,b in zip(out,out[1:]):a[2]=min(a[2],max(a[1]+.05,b[1]-.02))
json.dump(out,open(A+'w.json','w'),ensure_ascii=False)
D=round(DUR+sum(d for _,d in C)+FIN,2);json.dump({'dur':D},open(A+'dur.json','w'))
f=[];p=0;L=''
for n,(c,d) in enumerate(C+[(DUR,FIN)]):
    f.append(f"[0:a]atrim={p}:{c},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,apad=pad_dur={d}[a{n}]");L+=f'[a{n}]';p=c
subprocess.check_call(['ffmpeg','-v','error','-y','-i',A+'voz_orig.mp3','-filter_complex',';'.join(f)+';'+L+f'concat=n={len(C)+1}:v=0:a=1','-ar','44100',A+'voz2.wav'])
print(D);print(' '.join(f"{a}@{b}" for a,b,c in out))
