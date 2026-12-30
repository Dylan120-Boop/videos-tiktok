# voz_orig.mp3 + words.json -> voz2.wav, w.json, dur.json. Pausas: (palabra(s) que siguen, segundos). El corte va al punto más callado.
import json,subprocess,re,unicodedata,numpy as np
A='muneco1/';FIN=1.2;SR=44100
PA=[('y este',.2),('el muneco tiene',.3),('tu abuela',.4),('uno',.2),('dos',.3),('tres quemalo',.3),('o el se',.3),('pero tu',.5),('le pone',.3),('y al',.4),('le dice',.4),('el muneco sonrie',.6),('faltan',.9),('todos salen',.2),('pero la',.2),('esta vacia',.5),('hay un',.7),('y entra',.3),('a tu casa',.4),('lo sigues',.5),('la sala',.4),('el pasillo',.5),('tu cuarto',.5),('en tu cama',.6),('jalas',.4),('es tu primo',.6),('tiene botones',.5),('y le sale',.3),('afuera',.6),('diez',.2),('nueve',.3),('ocho',.3),('miras por',.4),('tu familia',.3),('tiene tu chaqueta',.4),('tiene tu cara y',.4),('y te saluda',.6),('siete',.6),('seis',.3),('te miras',.3),('son de',.5),('cinco cuatro',.6),('cuatro',.3),('abajo',.3),('falta el',.1),('y todos',.4),('miran',.5),('que haces',.8),('la a',.2),('o la b',.1),('sigueme',.1)]
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',A+'voz_orig.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4')
h=441;db=20*np.log10(np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1))+1e-6)  # 10 ms
J=json.load(open(A+'words.json'));W=[w for w in(J['words'] if isinstance(J,dict) else J) if w.get('type','word')=='word' and not w['text'].startswith('[')]
nor=lambda s:re.sub('[^a-z]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode());N=[nor(w['text']) for w in W]
for w in W:w['s'],w['e']=w['start'],w['end']
C=[]
for i in range(1,len(W)):
    p,w=W[i-1],W[i]
    if not re.search(r'[.,:!?]$',p['text']):continue
    x,y=int((p['start']+.12)*100),int(min(w['end'],w['start']+.25)*100)
    s=np.convolve(db[x:y],np.ones(5)/5,'same');k=x+2+int(np.argmin(s[2:-2]));th=max(-46,db[k]+9)
    q=k
    while q<y and db[q]<th:q+=1
    r=k
    while r>x and db[r]<th:r-=1
    p['e']=r/100+.03;w['s']=max(q/100-.02,k/100);p['c']=(r+q)/200
used=set()
for f,d in PA:
    f=f.split();k=next((i for i in range(len(N)) if N[i:i+len(f)]==f and i not in used),None)
    if k is None:print('FALTA',f);continue
    used.add(k);C.append((W[k-1].get('c',W[k-1]['e']),d))
C.sort();DUR=min(len(a)/SR,W[-1]['end']+.15);sh=lambda t:t+sum(d for c,d in C if t>=c)
out=[[w['text'],round(sh(w['s']),3),round(max(sh(w['s'])+w['e']-w['s'],sh(w['s'])+.08),3)] for w in W]
for x,y in zip(out,out[1:]):x[2]=min(x[2],max(x[1]+.05,y[1]-.02))
json.dump(out,open(A+'w.json','w'),ensure_ascii=False);D=round(DUR+sum(d for _,d in C)+FIN,2);json.dump({'dur':D},open(A+'dur.json','w'))
o=[];p=0;fa=np.linspace(0,1,220)
for c,d in C+[(DUR,FIN)]:
    q=a[int(p*SR):int(c*SR)].copy();q[:220]*=fa;q[-220:]*=fa[::-1];o+=[q,np.zeros(int(d*SR),'f4')];p=c
o=np.concatenate(o);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',A+'voz2.wav'],input=o.astype('f4').tobytes())
print(D);print(' '.join(f"{x}@{s}" for x,s,e in out))
