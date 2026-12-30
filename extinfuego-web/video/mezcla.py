# Día 43. Mezcla voz + música (entra con el logo y baja sola bajo la voz) + efectos. Uso: python3 mezcla.py mix.wav
# Efectos de a/sfx (Pixabay) más fuego, descarga y alarma sintetizados acá mismo.
import subprocess,sys,numpy as np,wave
SR=44100;T=82.9;N=int(SR*T);R=np.random.default_rng(7)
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
mete(fuego(3.3,.5)*np.linspace(.5,1,int(3.3*SR))[:,None],0,.1,amb,.3)                            # brasas del título
pon('typing',3.25,.45,False,amb,fade=.05);pon('typing',4.6,.4,False,amb,dur=1.1,fade=.1)          # el Chico Fresa
mete(fuego(3.0,1.4)*np.linspace(0,1,int(3.0*SR))[:,None]**2,5.55,.24,amb,.02)                    # algo se quema
mete(alarma(.48),6.55,.09,amb);mete(alarma(3.55),7.15,.11,amb)                                    # pi-pi-pi
mete(fuego(3.2),8.5,.5,amb,.05);pon('fuego-real',8.5,.45,False,amb,dur=2.4,fade=.1);pon('fuego-real',10.6,.3,False,amb,dur=1.0,fade=.3)
mete(descarga(1.3),11.62,.42,amb,.25);pon('descarga-real',11.58,.35,False,amb,dur=1.35,fade=.3) # el extintor
pon('typing',22.45,.38,False,amb,fade=.05)                                                          # hoy le toca a Extinfuego
mete(fuego(1.9,.9),40.88,.3,amb,.25);pon('fuego-real',40.88,.3,False,amb,dur=1.9,fade=.4)        # capacitación con fuego real
mete(fuego(.8,.6),47.9,.16,amb,.2)                                                                 # el fuego del logo
mete(fuego(3.7,.8),52.9,.15,amb,.4);mete(descarga(1.5),54.88,.28,amb,.12)                         # la página: apagás el fuego
mete(fuego(.75),68.72,.42,amb,.08);mete(alarma(.65),68.74,.1,amb)                                  # "no tocar"
mete(descarga(.85),69.08,.42,amb,.2)
mete(fuego(8.6,.45),74.3,.08,amb,.5)                                                               # brasas del cierre
mete(fuego(.75,.9),80.88,.4,amb,.06);mete(descarga(1.1),81.28,.42,amb,.3);pon('descarga-real',81.25,.3,False,amb,dur=1.2,fade=.35)
# ---- golpes y transiciones
L=[('impact-bass-2',.3,.45),('pop',1.41,.25),('pop',2.29,.22),('whoosh-short',3.0,.18),
 ('whoosh',8.45,.32),('impact-bass-2',8.79,.55),('pop',8.79,.3),('pop',9.27,.3),('pop',9.61,.32),('whoosh',10.45,.3),('click',10.95,.35),('pop',10.95,.2),
 ('sparkle',12.95,.22),('impact-bass-1',13.95,.55),('whoosh-short',14.82,.15),('impact-bass-2',15.65,.4),
 ('whoosh-short',16.98,.15),('pop',17.07,.3),('whoosh-short',17.66,.15),('pop',17.75,.3),('whoosh-short',18.23,.15),('pop',18.32,.3),
 ('whoosh-short',19.05,.22),('error',20.12,.4),('whoosh',20.82,.3),('pop',21.23,.3),('whoosh',22.05,.3),('whoosh-short',22.15,.15),
 ('whoosh',23.75,.28),('impact-bass-2',24.32,.35),('whoosh',25.2,.25),('pop',25.39,.3),('impact-bass-1',26.08,.4),
 ('whoosh-short',26.84,.25),('whoosh-short',27.14,.25),('whoosh-short',27.45,.25),('whoosh',28.15,.3),('pop',29.43,.3),('pop',30.04,.3),('pop',30.8,.32),
 ('whoosh',31.15,.28),('impact-bass-2',31.26,.35),('whoosh-short',32.27,.2),('pop',32.4,.25),('whoosh-short',32.93,.2),('pop',33.06,.25),('whoosh-short',33.54,.2),('pop',33.66,.25),
 ('whoosh',34.4,.28),('impact-bass-1',36.36,.4),('impact-bass-2',36.9,.35),
 ('whoosh',38.3,.28),('impact-bass-2',38.51,.35),('whoosh-short',39.47,.2),('chime',39.8,.22),('whoosh-short',40.08,.2),('pop',40.2,.25),('whoosh',40.85,.28),('impact-bass-1',41.1,.4),
 ('whoosh',42.55,.28),('click',43.12,.4),('pop',43.22,.3),('whoosh-short',44.35,.18),('click',44.87,.4),('pop',44.97,.3),
 ('whoosh',46.0,.28),('sparkle',46.2,.25),('pop',46.55,.3),('pop',46.97,.3),('whoosh-short',48.62,.15),('whoosh-short',48.95,.12),('impact-bass-1',49.41,.42),
 ('whoosh',49.95,.3),('whoosh',51.6,.3),('impact-bass-2',51.95,.4),
 ('whoosh-short',56.45,.18),('whoosh-short',59.0,.18),('whoosh-short',62.3,.18),('whoosh',64.65,.22),('notification',64.85,.35),('whoosh-short',65.65,.18),('whoosh-short',66.1,.12),
 ('impact-bass-1',68.72,.6),('whoosh',69.08,.25),('impact-bass-2',69.4,.35),('whoosh-short',70.3,.15),('whoosh',70.44,.2),('pop',71.58,.3),
 ('whoosh',72.68,.25),('notification',72.78,.35),('whoosh',74.25,.3),('impact-bass-2',76.08,.35),('whoosh-short',77.11,.15),('impact-bass-1',77.72,.5),('pop',79.09,.35),
 ('whoosh',80.88,.25),('whoosh',81.28,.3)]
for n,t,v in L:pon(n,t,v)
for t in [54.88,56.82,57.72,58.65,59.3,62.63,63.63,64.57,68.72]:pon('click-soft',t,.3)       # toques del dedo
for k in range(8):pon('click-soft',23.82+k*.07+.2,.08)                                           # fotos del muro
for k in range(0,20,2):pon('click-soft',15.65+.75*(1-(1-(k+.5)/20)**.25),.12)                    # contador +20
for k in range(12):pon('click-soft',36.9+1.25*(1-(1-(k+.5)/12)**.25),.1)                         # contador 1.200 m
for k in range(10):pon('key-press',14.95+k*.04,.18)                                              # buscador: extinfuego
for k in range(12):pon('key-press',19.1+k*.062,.2)                                               # "página web de extinfuego"
for k in range(7):pon('key-press',63.72+k*.075,.18)                                              # "Carlos Rojas"
for k in range(4):pon('click-soft',73.0+k*.2,.14)                                                # el pedido, armado
for i in range(19):pon('click-soft',49.95+((np.sin((i+40)*127.1+311.7)*43758.5453)%1)*.45,.07)  # cuadritos del muro
# ---- voz, música y mezcla
voz=rd('voz.mp3')[:N];v=np.zeros((N,2));v[:len(voz)]=voz;v/=abs(v).max()
m0=rd('musica.mp3');m0/=abs(m0).max();m=np.zeros((N,2));i0=int(13.93*SR);m[i0:]=m0[:N-i0];m[i0:i0+int(.04*SR)]*=np.linspace(0,1,int(.04*SR))[:,None]
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)
tt=np.arange(N)/SR;corte=1-.85*np.clip((tt-68.7)/.1,0,1)*np.clip((69.45-tt)/.2,0,1)              # silencio musical al tocar el botón
g=(.32-.22*h)*corte;g[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))
x=v*.85+m*g[:,None]+fx*.42+amb*.42*(1-.45*h)[:,None]
x/=max(1,abs(x).max())/.98
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
r=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);print('voz',r(v*.85),'música',r(m*g[:,None]),'efectos',r(fx*.42),'ambiente',r(amb*.42))
