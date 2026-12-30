# Mezcla voz + música (entra con el logo y baja sola bajo la voz) + efectos. Uso: python3 mezcla.py mix.wav
# Efectos de a/sfx (Pixabay) más fuego, descarga y alarma sintetizados acá mismo.
import subprocess,sys,numpy as np,wave
SR=44100;T=71.1;N=int(SR*T);R=np.random.default_rng(7)
def rd(f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2);return a.copy()
fx=np.zeros((N,2));amb=np.zeros((N,2))
def mete(a,t,v,bus,fade=.03):
    i=int(t*SR)
    if i<0:a=a[-i:];i=0
    a=a[:N-i].copy();k=min(len(a),int(fade*SR))
    if k:a[:k]*=np.linspace(0,1,k)[:,None];a[-k:]*=np.linspace(1,0,k)[:,None]
    bus[i:i+len(a)]+=a*v
def pon(n,t,v,pico=True,bus=None,dur=None,fade=0):
    a=rd(f'a/sfx/{n}.mp3');a/=abs(a).max();p=int(np.argmax(np.abs(a).max(1)>.7)) if pico else 0
    if n.startswith('impact'):dur=dur or .9;a[p:]*=np.exp(-np.arange(len(a)-p)/(.17*SR))[:,None]   # estos traen cola larga: golpe seco
    if dur:a=a[:p+int(dur*SR)]
    mete(a,t-p/SR,v,fx if bus is None else bus,fade)
def banda(x,lo,hi):
    F=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);F[(f<lo)|(f>hi)]=0;return np.fft.irfft(F,len(x),axis=0)
def env(n,at,rel):
    e=np.ones(n);a=min(n,int(at*SR));r=min(n,int(rel*SR));e[:a]=np.linspace(0,1,a);e[n-r:]*=np.linspace(1,0,r);return e[:,None]
def fuego(d,ruido=1.):   # retumbo grave + chasquidos
    n=int(d*SR);g=banda(R.standard_normal((n,1)),35,380);g/=abs(g).max();lento=1+.35*np.sin(np.linspace(0,d*5.3,n))[:,None]
    c=np.zeros((n,2))
    for t0 in R.uniform(0,d,int(30*d)):
        i=int(t0*SR);L=int(R.uniform(.002,.014)*SR);c[i:i+L,R.integers(2)]+=(R.standard_normal(L)*np.exp(-np.arange(L)/(L/4))*R.uniform(.15,1)**2)[:n-i]
    c=banda(c,900,9000);c/=abs(c).max()
    return (g*.55*lento*ruido+c*.75)*env(n,.08,.25)
def descarga(d):         # pshhh + golpe de válvula
    n=int(d*SR);s=banda(R.standard_normal((n,2)),700,9500);s/=abs(s).max();s*=(1+.12*np.sin(np.linspace(0,d*37,n)))[:,None]
    k=int(.09*SR);g=banda(R.standard_normal((k,1)),40,220);g=g/abs(g).max()*np.exp(-np.arange(k)/(k/3))[:,None]
    s[:k]+=g*.9;return s*env(n,.025,.18)
def alarma(d,on=.15,off=.09,f0=3150):  # detector de humo
    t=np.arange(int(d*SR))/SR;w=np.sin(2*np.pi*f0*t)+np.sin(6*np.pi*f0*t)/3;g=(t%(on+off))<on
    g=np.convolve(g.astype(float),np.ones(80)/80,'same');return np.stack([w*g]*2,1)*.6
# ---- ambiente (baja un poco bajo la voz)
pon('typing',.12,.22,False,amb,fade=.05);pon('typing',1.62,.22,False,amb,dur=1.35,fade=.1)
mete(fuego(2.5,1.4)*np.linspace(0,1,int(2.5*SR))[:,None]**2,2.95,.22,amb,.02)   # el humo: algo se quema
mete(alarma(.48),4.86,.1,amb);mete(alarma(3.45),5.45,.12,amb)                      # pi-pi-pi
mete(fuego(2.1),5.45,.5,amb);pon('fuego-real',5.45,.45,False,amb,dur=2.05,fade=.1)
mete(descarga(2.25),8.68,.42,amb,.25);pon('descarga-real',8.6,.35,False,amb,dur=2.2,fade=.3)
mete(fuego(1.05,.6),30.02,.18,amb,.2)                                               # el fuego del logo
mete(fuego(3.7,.8),37.6,.16,amb,.4);mete(descarga(1.5),39.8,.3,amb,.12)             # la página: apagás el fuego
mete(fuego(1.45),62.12,.42,amb,.08);mete(alarma(1.35),62.14,.1,amb)                 # "no tocar"
mete(descarga(.85),63.42,.42,amb,.2)
# ---- golpes y transiciones
L=[('impact-bass-2',5.45,.55),('pop',5.5,.3),('pop',6.02,.3),('pop',6.64,.32),('whoosh',7.42,.3),('pop',8.75,.3),('whoosh',10.42,.3),
 ('impact-bass-1',10.72,.55),('sparkle',10.8,.22),('impact-bass-2',11.84,.4),('whoosh-short',13.86,.15),('pop',13.95,.3),('whoosh-short',14.62,.15),('pop',14.71,.3),
 ('whoosh-short',15.22,.15),('pop',15.31,.3),('whoosh',16.12,.3),('impact-bass-1',16.3,.4),('impact-bass-2',18.3,.35),('whoosh-short',20.0,.25),('error',21.2,.4),
 ('whoosh',22.03,.3),('whoosh-short',22.15,.15),('impact-bass-2',22.3,.35),('whoosh',24.0,.28),('click',24.72,.4),('pop',24.82,.3),('whoosh-short',25.93,.2),
 ('click',26.47,.4),('pop',26.57,.3),('whoosh',27.68,.3),('sparkle',27.95,.25),('pop',28.45,.3),('pop',28.75,.3),('whoosh-short',31.05,.15),('whoosh-short',31.43,.12),
 ('impact-bass-1',32.0,.42),('whoosh',32.55,.3),('whoosh',35.35,.3),('impact-bass-2',35.85,.4),('chime',41.3,.3),
 ('whoosh-short',43.35,.18),('whoosh-short',46.55,.18),('pop',47.15,.25),('pop',47.45,.25),('pop',47.75,.25),('pop',48.05,.25),('whoosh-short',48.95,.15),
 ('whoosh-short',49.15,.18),('whoosh-short',52.75,.18),('whoosh-short',55.65,.18),('whoosh',58.0,.22),('notification',58.2,.35),('whoosh-short',59.05,.18),
 ('impact-bass-1',62.12,.6),('whoosh',63.42,.25),('whoosh',63.8,.2),('whoosh-short',64.05,.18),('whoosh',65.85,.22),
 ('whoosh',68.53,.3),('impact-bass-1',68.62,.5),('impact-bass-2',68.9,.35),('pop',69.4,.28)]
for n,t,v in L:pon(n,t,v)
for t in [43.72,44.62,45.55,49.45,55.98,56.98,57.92,67.92]:pon('click-soft',t,.3)              # toques del dedo
for k in range(0,20,2):pon('click-soft',11.84+.7*(1-(1-(k+.5)/20)**.25),.12)                    # contador +20
for k in range(12):pon('click-soft',18.3+1.3*(1-(1-(k+.5)/12)**.25),.1)                         # contador 1.200 m
for k in range(12):pon('key-press',20.05+k*.066,.2)                                             # buscador
for k in range(7):pon('key-press',57.07+k*.075,.18)                                             # "Carlos Rojas"
for i in range(19):pon('click-soft',32.6+((np.sin((i+40)*127.1+311.7)*43758.5453)%1)*.7,.07)   # cuadritos del muro
# ---- voz, música y mezcla
voz=rd('voz.mp3')[:N];v=np.zeros((N,2));v[:len(voz)]=voz;v/=abs(v).max()
m0=rd('musica.mp3');m0/=abs(m0).max();m=np.zeros((N,2));i0=int(10.70*SR);m[i0:]=m0[:N-i0];m[i0:i0+int(.04*SR)]*=np.linspace(0,1,int(.04*SR))[:,None]
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)
tt=np.arange(N)/SR;corte=1-.85*np.clip((tt-62.1)/.1,0,1)*np.clip((63.9-tt)/.2,0,1)              # silencio musical al tocar el botón
g=(.32-.22*h)*corte;g[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))
x=v*.85+m*g[:,None]+fx*.42+amb*.42*(1-.45*h)[:,None]
x/=max(1,abs(x).max())/.98
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
r=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);print('voz',r(v*.85),'música',r(m*g[:,None]),'efectos',r(fx*.42),'ambiente',r(amb*.42))
