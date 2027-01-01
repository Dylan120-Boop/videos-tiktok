# python3 motor/chancla_dante.py frases.mp3 frases.json: cambia en la voz de la chancla las frases con "Nico" por las mismas con "Dante"
import json,sys,subprocess,re
import numpy as np
SR=44100
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16).astype(float)/32768
A=rd('chancla/voz.mp3');B=rd(sys.argv[1]);W=json.load(open('chancla/w.json'));J=json.load(open(sys.argv[2]));J=J['words'] if isinstance(J,dict) else J
N=[[w['text'],w['start'],w['end']] for w in J]
P=[i for i,w in enumerate(W) if w[0].strip('.,')=='Nico'];Q=[i for i,w in enumerate(N) if w[0].strip('.,')=='Dante'];assert len(P)==len(Q)==7
def fr(L,i):
    a=i
    while a and L[a-1][0][-1] not in '.?!':a-=1
    b=i
    while L[b][0][-1] not in '.?!':b+=1
    return a,b
def rms(x):y=x[np.abs(x)>.01];return np.sqrt((y**2).mean())
g=rms(A)/rms(B);out=[];T=0;c=0;k=0;R=[]
def add(x):
    x=x.copy();n=int(.006*SR);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);R.append(x);return len(x)/SR
i0=0
for p,q in zip(P,Q):
    a,b=fr(W,p);c1,d=fr(N,q)
    # mitad del silencio antes y después, para no cortar palabras
    s=max(W[a-1][2]+.01,W[a][1]-.07);e=min(W[b+1][1]-.01,W[b][2]+.1)
    ns=max(N[c1-1][2]+.01 if c1 else 0,N[c1][1]-.07);ne=min(N[d+1][1]-.01,N[d][2]+.1)
    for w in W[i0:a]:out.append([w[0],round(w[1]-c+T,3),round(w[2]-c+T,3)])
    T+=add(A[int(c*SR):int(s*SR)])
    for w in N[c1:d+1]:out.append([w[0],round(w[1]-ns+T,3),round(w[2]-ns+T,3)])
    T+=add(B[int(ns*SR):int(ne*SR)]*g);c=e;i0=b+1
for w in W[i0:]:out.append([w[0],round(w[1]-c+T,3),round(w[2]-c+T,3)])
add(A[int(c*SR):]);x=np.concatenate(R);D='tiktok/chancla/'
subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','160k',D+'voz.mp3'],input=(np.clip(x,-1,1)*32767).astype(np.int16).tobytes(),check=True)
d0=json.load(open('chancla/dur.json'))['dur'];json.dump(out,open(D+'w.json','w'),ensure_ascii=False);json.dump({'dur':round(d0+out[-1][2]-W[-1][2],2)},open(D+'dur.json','w'))
print(len(W),len(out),g,out[-1],open(D+'dur.json').read(),' '.join(w[0] for w in out)[:200])
