# Voz de los clips + música bajita (se corta en el remate) + efectos. Uso: python3 mezcla.py base.mkv mix.wav
import subprocess,sys,numpy as np,wave
SR=44100
def rd(f,af=None):
    c=['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-'];return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
v=rd(sys.argv[1],'highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4');N=len(v);v/=abs(v).max();fx=np.zeros((N,2))
INS=[(10.46,1.4667),(18.9,1.5)]   # esperas agregadas, igual que en capa.html
def nuevo(t):return t+sum(d for a,d in INS if t>a)
def pon(n,t,vol,dur=None,real=False):
    if not real:t=nuevo(t)
    a=rd(f'sfx/{n}.mp3');a/=abs(a).max();p=int(np.argmax(np.abs(a).max(1)>.7)) if n in('pop','chime','vine','click-soft','bonk') or n.startswith('impact') else 0
    if n.startswith('impact'):dur=dur or .8;a[p:]*=np.exp(-np.arange(len(a)-p)/(.16*SR))[:,None]
    if dur:a=a[:p+int(dur*SR)];k=int(.05*SR);a[-k:]*=np.linspace(1,0,k)[:,None]
    i=int(t*SR)-p
    if i<0:a=a[-i:];i=0
    a=a[:N-i];fx[i:i+len(a)]+=a*vol
PZ=[(10.47,11.8),(14.73,15.75),(18.87,19.7),(22.87,23.95),(26.7,27.62),(31.93,34.3),(35.3,38.45)];FIN=49.77
pon('whoosh',.02,.3);pon('pop',.05,.3);pon('pop',.33,.35);pon('pop',5.5,.3);pon('vine',7.69,.75)
for a,b in PZ:pon('whoosh-short',a,.22);pon('pop',a+.05,.25);pon('chime',b,.3,1.2)
pon('tictac',11.95,.3,.95);pon('sparkle',16.0,.35);pon('aplauso',21.8,.3,1.3);pon('boing',30.24,.3)
for t,d in [(20.42,1.35),(27.98,1.1),(32.46,.8)]:pon('fah',t,.8,d,True)
for n,t in [('tres',10.42),('dos',10.89),('uno',11.36),('ya',11.83)]:pon('cuenta-'+n,t,.75,None,True);pon('impact-bass-1',t,.5,None,True)
pon('scratch',30.9,.5);pon('vine',31.02,.7);pon('samba',34.45,.4,1.6);pon('aplauso',39.0,.3,1.4)
pon('bocina',42.15,.4,1.7);pon('sparkle',42.2,.3);pon('caja',44.3,.45);pon('whoosh',45.13,.25);pon('grillos',45.3,.4,1.2);pon('vine',46.5,.7);pon('trombon',46.55,.4,1.25)
pon('violin',47.8,.5,3.6);pon('bonk',FIN-.02,.3);pon('whoosh',FIN,.3);pon('pop',FIN+.4,.3)
m0=rd('musica.mp3');m0/=abs(m0).max();m=np.zeros((N,2));m[:]=m0[:N]
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)
t=np.arange(N)/SR-sum(d for a,d in INS);corte=1-np.clip((t-45.0)/.15,0,1)*np.clip((FIN+1.4-t)/.3,0,1)   # silencio para "me siento engañado"
g=(.2-.11*h)*corte;g[:int(.3*SR)]*=np.linspace(0,1,int(.3*SR));g[-int(.8*SR):]*=np.linspace(1,0,int(.8*SR))
x=v*.9+m*g[:,None]+fx*.4;x/=max(1,abs(x).max())/.98
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
