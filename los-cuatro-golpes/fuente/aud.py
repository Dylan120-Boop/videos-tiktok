import numpy as np,wave,json
from scipy.signal import butter,sosfilt,fftconvolve
sr=44100;D=json.load(open('dur.json'))['dur'];N=int(D*sr);R=np.random.default_rng(2)
B={k:np.zeros((N+sr*5,2)) for k in('mus','fx')}
def put(b,x,t,g=1,p=0):
    i=int(t*sr);b=B[b];n=min(len(x),len(b)-i)
    if n>0:b[i:i+n,0]+=x[:n]*g*(1-max(p,0));b[i:i+n,1]+=x[:n]*g*(1+min(p,0))
T=lambda d:np.arange(int(d*sr))/sr
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=sr,output='sos'),x)
def env(x,a,r):
    n=len(x);e=np.ones(n);A=int(a*sr);Q=int(r*sr);e[:A]=np.linspace(0,1,A);e[-Q:]*=np.linspace(1,0,Q);return x*e
tone=lambda f,d,a,h=(1,.3,.1):sum(q*np.sin(2*np.pi*f*(i+1)*T(d)) for i,q in enumerate(h))*np.exp(-a*T(d))
ir=R.normal(size=int(1.6*sr))*np.exp(-T(1.6)*4);ir=flt(ir,3000);ir/=np.sqrt((ir**2).sum())
rev=lambda x,w=.4:np.concatenate([x,np.zeros(len(ir)-1)])*(1-w)+fftconvolve(x,ir)*w
def knock(hard=1,deep=0):
    x=flt(R.normal(size=int(.22*sr)),900 if deep else 1800)*np.exp(-T(.22)*55)*1.6+tone(105 if deep else 150,.22,26,(1,.6,.35))+tone(330 if not deep else 210,.22,45,(.5,.3));return rev(x*hard,.35 if deep else .18)
def pad(notes,d,cut=700):
    t=T(d);x=sum(np.sin(2*np.pi*440*2**((m-69)/12)*(1+dt)*t+R.random()*6)*(1/(h)) for m in notes for h in(1,) for dt in(-.003,0,.0035))+.35*sum(((440*2**((m-69)/12)*t)%1-.5) for m in notes);return env(flt(x,cut),min(1.2,d/3),min(1.2,d/3))*.12
def pluck(m,d=1.6):
    f=440*2**((m-69)/12);return rev(tone(f,d,4.5,(1,.0,.35,.0,.12))*np.minimum(1,T(d)*300),.45)
riser=lambda d:env(flt(R.normal(size=int(d*sr)),2500)*np.linspace(0,1,int(d*sr))**2.5,.05,.03)
boom=lambda:rev(np.sin(2*np.pi*np.cumsum(38+60*np.exp(-T(2)*9))/sr)*np.exp(-T(2)*2.4),.3)
heart=lambda:np.concatenate([tone(52,.16,22)*np.minimum(1,T(.16)*200),np.zeros(int(.07*sr)),tone(46,.25,16)*np.minimum(1,T(.25)*200)*.8])
# musica
for t0,t1,n in((0,7.8,(38,45)),(7.8,14.5,(38,44,50)),(14.5,23.4,(36,43,51)),(23.4,32,(38,45,53)),(32,36.2,(41,48,57,60)),(36.2,42.6,(38,45,53,57)),(42.6,53.1,(37,44)),(53.1,60,(37,44,50)),(60,66,(36,43)),(65.9,73,(41,48,57,60,65)),(73,82,(37,43)),(82.2,92.2,(36,42,48))):put('mus',pad(n,t1-t0+.8,600 if t0>42 and t0<65 else 900),t0,1)
mot=[62,65,69,68,65,62,61,65]
t=0;i=0
while t<31.5:
    if not 17.2<t<19.4:put('mus',pluck(mot[i%8]+12),t,.075,.35*(-1)**i)
    t+=.47;i+=1
for j,m in enumerate([65,69,72,77,76,72,69,65]*2):
    if 32+j*.5<39:put('mus',pluck(m),32+j*.5,.1,.3*(-1)**j)
for j,m in enumerate([65,69,72,77,81,77,72,69,65,72]):put('mus',pluck(m),67.9+j*.5,.11,.3*(-1)**j)
t=42.8
while t<66:
    if not 46.3<t<49.6 and not 62<t<64:put('mus',heart(),t,.55)
    t+=.95 if t<53 else .72
t=74.9
while t<91:put('mus',heart(),t,.55+.2*(t>83));t+=.8 if t<83 else .58
for a,b in((6.6,1.3),(15.4,1.1),(82.9,.45),(86.4,1.5),(90.2,.9)):put('mus',riser(b),a,.14)
for a in(7.9,16.5,42.65,48.55,83.35,91.55):put('mus',boom(),a,.75)
# efectos
w=flt(R.normal(size=N),420)*(.55+.45*np.sin(2*np.pi*.13*np.arange(N)/sr));put('fx',w,0,.16)
for k in(1.55,1.9,2.25):put('fx',knock(),k,.75)
for k in(3.94,4.2,4.46,4.76):put('fx',knock(1,1),k,.95)
for k in(24.0,24.6,25.2):put('fx',tone(900,.08,50),k-.6,.12)
def creak(d,f0=260):
    f=f0+90*np.sin(np.linspace(0,5,int(d*sr)))+40*R.normal(size=int(d*sr)).cumsum()/200;x=((np.cumsum(np.clip(f,60,600))/sr)%1-.5);return rev(env(flt(x,1500),.05,.1),.3)
for a,d in((2.93,.4),(16.5,.6),(67.25,.6)):put('fx',creak(d),a,.17)
for a in(10.45,10.7,11.0,43.2,43.6,44.1):put('fx',flt(R.normal(size=int(.06*sr)),3000,'high')*np.exp(-T(.06)*50),a,.2)
for a in(11.2,44.35,39.05):put('fx',tone(90,.5,9),a,.5)
for i,k in enumerate((30.0,30.38,30.76)):put('fx',tone(520,.15,22),k,.13)
put('fx',tone(260,.5,7,(1,.5,.4)),31.14,.16)
for i in range(3):put('fx',tone(1700,.18,22,(1,.5)),40.2+i*.35,.09)
put('fx',knock(.7),34.97,.5)
for k in(46.7,47.25,47.8):put('fx',knock(1.1),k,1.0,-.15)
put('fx',flt(knock(1,1),1500),48.55,1.15,.75)      # el cuarto: otro timbre, del otro lado
for k in(62.45,63.0,63.55):put('fx',knock(1.1),k,1.0)
for i in range(4):put('fx',tone(620,.09,40),54.43+i*.26,.12)
for i in range(3):put('fx',tone(620+i*110,.12,30),64.4+i*.3,.12)
put('fx',flt(R.normal(size=int(.35*sr)),500)*np.exp(-T(.35)*9),71.85,.5)
put('fx',flt(knock(1.2,1),1500),82.55,1.35,.6)
put('fx',tone(1700,.35,12,(1,.5,.2)),90.25,.2)
sc=sum(np.sin(2*np.pi*f*T(.75)*(1+.01*np.sin(40*T(.75)))) for f in(1046,1108,1480,1568,2217))*np.minimum(1,T(.75)*30)*np.exp(-T(.75)*1.2);put('fx',rev(sc,.35),91.55,.085)
B['fx'][int(92.2*sr):]*=0;B['mus'][int(92.25*sr):]*=0
for k in(92.5,92.75,93.0,93.32):put('fx',knock(1.1,1),k,1.0)
def save(n,b):
    b=b[:N];print(n,np.abs(b).max());w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(b,-1,1)*32000).astype('<i2').tobytes())
save('mus.wav',B['mus']*.6);save('fx.wav',B['fx']*.6)
f=wave.open('voz_t.wav');v=np.frombuffer(f.readframes(f.getnframes()),np.int16)/32768
a,b=int(49.6*sr),int(52.95*sr);z=v.copy();q=flt(flt(v[a:b],1500),1500);q=rev(q*1.7,.3)[:b-a];k=np.ones(b-a);k[:800]=np.linspace(0,1,800);k[-800:]=np.linspace(1,0,800);z[a:b]=v[a:b]*(1-k)+(q+.12*v[a:b])*k
save('voz_f.wav',np.stack([z,z],1))
