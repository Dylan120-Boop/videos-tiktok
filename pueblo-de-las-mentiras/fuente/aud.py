import numpy as np,wave
sr=44100;D=48.7;N=int(sr*D);R=np.random.default_rng(4);mus=np.zeros((N+sr*4,2));fx=np.zeros((N+sr*4,2))
def put(b,x,t,g=1,p=0):
    i=int(t*sr);n=min(len(x),len(b)-i);b[i:i+n,0]+=x[:n]*g*(1-max(p,0));b[i:i+n,1]+=x[:n]*g*(1+min(p,0))
C={}
def pluck(m,d=1.1,br=.5):
    k=(m,d,br)
    if k in C:return C[k]
    f=440*2**((m-69)/12);P=int(sr/f);b=R.uniform(-1,1,P);b=br*b+(1-br)*(b+np.roll(b,1))/2;n=int(d*sr);o=np.empty(n)
    for i in range(0,n,P):
        e=min(P,n-i);o[i:i+e]=b[:e];b=.996*(b+np.roll(b,1))/2
    C[k]=o*np.minimum(1,np.linspace(0,60,n)[::-1]);return C[k]
def tone(f,d,a=6,h=(1,.3,.1)):
    t=np.arange(int(d*sr))/sr;return sum(q*np.sin(2*np.pi*f*(i+1)*t) for i,q in enumerate(h))*np.exp(-a*t)*np.minimum(1,t*200)
def sweep(f0,f1,d):
    t=np.linspace(0,1,int(d*sr));f=f0*(f1/f0)**t;return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t)**.5
def noise(d,a,lp=1):
    n=int(d*sr);x=R.normal(size=n);x=np.convolve(x,np.ones(lp)/lp,'same')*np.sqrt(lp);return x*np.exp(-a*np.arange(n)/sr)*.3
ch={'C':[60,64,67,72],'F':[60,65,69,72],'G':[59,62,67,71],'Am':[60,64,69,72],'Em':[59,64,67,71],'Dm':[62,65,69,74]}
bs={'C':48,'F':53,'G':43,'Am':45,'Em':52,'Dm':50}
def play(t0,t1,seq,bt,soft):
    t=t0;i=0
    while t<t1-.05:
        c=seq[(i//8)%len(seq)];s=i%8
        if s in(0,4):put(mus,pluck(bs[c],1.4,.2),t,.5)
        if soft:put(mus,pluck(ch[c][[0,1,2,3,2,1,2,1][s]],1.8,.2),t,.34,.3*(-1)**i)
        else:
            if s in(0,3,4,6):[put(mus,pluck(n+12,.5,.6),t+j*.012,.17,.25) for j,n in enumerate(ch[c])]
            if s in(2,6):put(mus,noise(.05,70),t,.16,-.3)
            if s in(1,5,7) :put(mus,pluck(ch[c][(i*3)%4]+12,.6,.5),t,.22,-.3)
        t+=bt/2;i+=1
play(0,25.4,['C','F','C','G'],.5,False);play(25.8,40.6,['Am','F','C','G'],.74,True);play(40.95,46.1,['C','F'],.5,False)
[put(mus,pluck(n+12,1.6,.5),47.55+j*.03,.3) for j,n in enumerate([48,55,60,64,67])]
G=lambda t,g=.22,f=260:(put(fx,sweep(f,f*2.6,.22),t,g),put(fx,tone(f*3.2,.12,30),t+.17,g*.7))
for t,f in((1.2,240),(1.75,290),(2.35,340),(4.2,260),(4.8,320),(11.25,300)):G(t,.22,f)
put(fx,sweep(180,700,.3),5.45,.2);put(fx,noise(.9,6,5),5.7,.75);put(fx,tone(70,.4,9),5.7,.6)
for i in range(12):put(fx,tone(500+R.random()*900,.07,50),5.95+R.random()*1,.12,R.uniform(-.6,.6))
for t in(7.7,8.5,9.2):put(fx,noise(.45,8,14),t,.35)
put(fx,tone(130,.9,4),12.6,.4);put(fx,tone(87,1.6,3),13.9,.45)
bell=lambda t,g:[put(fx,tone(f,3,a,(1,)),t,g*q) for f,a,q in((392,1.4,1),(784,2,.6),(938,2.6,.45),(1176,3,.35),(1960,5,.2))]
bell(14.7,.13);bell(22.65,.1)
for i in range(6):put(fx,tone(320+30*(i%2),.06,50),21.1+i*.24,.18)
for t in(30.9,32.8,35.7):G(t,.13,200)
put(fx,sweep(600,900,.09),33.6,.12);put(fx,sweep(600,950,.09),33.8,.12)
r=noise(1.95,0,3)*.5;r*=np.minimum(1,np.minimum(np.arange(len(r)),np.arange(len(r))[::-1])/(sr*.15));put(fx,r,39.05,.32)
put(fx,tone(1250,.4,9),42.15,.1)
G(45.95,.25,300);[put(fx,tone(f,1.1,a,(1,.4)),46.17,g) for f,a,g in((830,5,.3),(1370,6,.22),(2210,8,.15),(120,14,.7))]
for i in range(5):put(fx,tone(1500-60*i,.12,25),46.6+i*.28,.07/(1+i*.4))
def save(n,b):
    b=b[:N];b[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr))[:,None];w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(b,-1,1)*32000).astype('<i2').tobytes())
save('mus.wav',mus*.8);save('fx.wav',fx)
