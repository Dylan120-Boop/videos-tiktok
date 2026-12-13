# Genera sfx.wav (efectos sincronizados con seg.json) y ev.json
import json,numpy as np,wave,sys
SR=44100;seg=json.load(open('seg.json'));dur=float(open(sys.argv[1]).read())
M=lambda i:i if i<1 else i+3
A=lambda i:seg[M(i)][0];E=lambda i:seg[M(i)][1]
C0=seg[1][0]-.3
ev=[["whoosh",A(i)-.25,.4] for i in range(1,len(seg)-3)]+[["whoosh",C0-.25,.4]]
import numpy as _n
KN=[[C0,0],[seg[2][0]-.1,6.8],[seg[3][0]+.2,12.85],[seg[3][0]+.2+2.15,15]]
RT=lambda c:float(_n.interp(c,[k[1] for k in KN],[k[0] for k in KN]))
ev+=[["click",RT(.4+k*.1),.18] for k in range(70)]+[["click",RT(8.6+k*.07),.3] for k in range(45)]+[["thump",RT(12.85),.9],["ding",RT(12.9),.6]]
ev+=[["thump",A(0)+.55,.7],["pop",A(0)+1.15,.35,900]]
ev+=[["pop",A(1)+.4,.3,1000],["pop",A(1)+2.2,.3,800]]
ev+=[["thump",A(2)+.5,.6],["pop",A(2)+1.2,.3,900]]
ev+=[["click",A(3)+.2+k*.05,.25] for k in range(0,24,2)]+[["ding",A(3)+1.5,.45],["thump",A(3)+2.0,.6]]
ev+=[["pop",A(4)+d,.3,f] for d,f in [(.1,900),(.9,1000),(1.8,1100)]]
d5=(E(5)-A(5)-1)/6;ev+=[["pop",A(5)+.3+i*d5,.3,800+i*90] for i in range(6)]+[["ding",E(5)-1.2,.45]]
ev+=[["shutter",A(6)+.15,.3],["pop",E(6)-1.4,.3,900]]
ev+=[["pop",A(7)+.4,.3,1000]]
ev+=[["click",A(8)+x,.5] for x in (.7,1.3,2.6)]+[["pop",A(8)+2.2,.3,1000]]
ev+=[["click",A(9)+.8,.5],["ding",A(9)+1.1,.5]]
ev+=[["thump",A(10),.7],["ding",A(12)+.3,.5]]
json.dump({"dur":dur,"ev":ev},open('ev.json','w'))
n=int(SR*(dur+.5));out=np.zeros(n)
def env(L,a=.005):
    t=np.arange(L)/SR;return np.minimum(1,t/a)*np.exp(-t*8)
for e in ev:
    k,t0,v=e[0],e[1],e[2];i=int(t0*SR)
    if i<0:continue
    if k=="whoosh":
        L=int(.45*SR);x=np.random.randn(L);x=np.convolve(x,np.ones(30)/30,'same');w=np.sin(np.linspace(0,np.pi,L))**2;s=x*w*.9
    elif k=="pop":
        L=int(.12*SR);t=np.arange(L)/SR;f=e[3];s=np.sin(2*np.pi*f*t*(1-t*3))*np.exp(-t*40)
    elif k=="thump":
        L=int(.35*SR);t=np.arange(L)/SR;s=np.sin(2*np.pi*(90-120*t)*t)*np.exp(-t*12)*1.2
    elif k=="click":
        L=int(.04*SR);t=np.arange(L)/SR;s=np.random.randn(L)*np.exp(-t*250)*.6+np.sin(2*np.pi*2400*t)*np.exp(-t*200)*.4
    elif k=="ding":
        L=int(.8*SR);t=np.arange(L)/SR;s=(np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t*5)*.5
    elif k=="shutter":
        L=int(.15*SR);t=np.arange(L)/SR;s=np.random.randn(L)*(np.exp(-t*60)+np.exp(-np.maximum(0,t-.07)*60)*(t>.07))*.7
    j=min(n,i+len(s));out[i:j]+=s[:j-i]*v
out=out/max(1,np.abs(out).max())*.8
with wave.open('sfx.wav','w') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes())
print(len(ev),'efectos')
