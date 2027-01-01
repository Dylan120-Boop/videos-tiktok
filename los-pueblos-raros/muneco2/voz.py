# voz_orig.mp3 + words.json -> voz2.wav, w.json, dur.json. Pausas: (palabra(s) que siguen, segundos). El corte va al punto más callado.
import json,subprocess,re,unicodedata,numpy as np
A='muneco2/';FIN=1.2;SR=44100
PA=[('le quitas',.25),('tres',.5),('tu papa',.35),('ahi esta',.15),('no te',.5),('todos suben',.3),('corres',.5),('pero tus',.4),('te cargan',.6),('te sientan',.4),('quieres',.6),('y tu boca',.6),('solo tu',.8),('te mira',.4),('y te reconoce',.5),('te dice',.5),('quitale',.3),('una',.7),('dos',.55),('el otro',.6),('tiene tu cara',.4),('tiene tu sonrisa',.4),('siete',.5),('ocho',.45),('se agacha',.5),('y lo',.5),('nueve',.4),('diez',.45),('jalas',.4),('once',.25),('la chaqueta sale',.3),('debajo',.7),('solo paja',.5),('doce',.6),('te miras',.9),('son tuyas',.5),('tu primo',.5),('tu familia',.4),('todo',.4),('pero falta',.9),('miras la',.5),('y no',.6),('hay un',.6),('tiene su',.5),('tiene sus',.4),('y en',.6),('tu abuela te',.5),('esta sonriendo',.5),('demasiado',.5),('que haces',.8),('la a',.2),('o la b',.2),('sigueme',.2)]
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
