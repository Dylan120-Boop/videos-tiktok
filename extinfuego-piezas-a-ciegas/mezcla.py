# Voz de los clips + música bajita (se corta en el remate) + efectos. Uso: python3 mezcla.py base.mkv mix.wav
import subprocess,sys,numpy as np,wave
SR=44100
def rd(f,af=None):
    c=['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-'];return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
v=rd(sys.argv[1],'highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4');N=len(v);v/=abs(v).max();fx=np.zeros((N,2))
def pon(n,t,vol,dur=None):
    a=rd(f'sfx/{n}.mp3');a/=abs(a).max();p=int(np.argmax(np.abs(a).max(1)>.7))
    if n.startswith('impact'):dur=dur or .8;a[p:]*=np.exp(-np.arange(len(a)-p)/(.16*SR))[:,None]
    if dur:a=a[:p+int(dur*SR)];k=int(.05*SR);a[-k:]*=np.linspace(1,0,k)[:,None]
    i=int(t*SR)-p
    if i<0:a=a[-i:];i=0
    a=a[:N-i];fx[i:i+len(a)]+=a*vol
PZ=[(10.47,11.8),(14.73,15.75),(18.87,19.7),(22.87,23.95),(26.7,27.62),(31.93,34.3),(35.3,38.45)];FIN=49.77
pon('whoosh',.02,.3);pon('pop',.05,.3);pon('pop',.33,.35);pon('pop',5.5,.3);pon('impact-bass-2',7.7,.5)
for a,b in PZ:pon('whoosh-short',a,.22);pon('pop',a+.05,.25);pon('chime',b,.3,1.2)
pon('pop',31.05,.3);pon('impact-bass-1',42.15,.5);pon('sparkle',42.2,.35);pon('whoosh',45.13,.25);pon('pop',45.3,.3)
pon('impact-bass-2',48.5,.45);pon('whoosh',FIN,.3);pon('pop',FIN+.4,.3)
m0=rd('musica.mp3');m0/=abs(m0).max();m=np.zeros((N,2));m[:]=m0[:N]
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)
t=np.arange(N)/SR;corte=1-np.clip((t-47.6)/.15,0,1)*np.clip((FIN-t)/.1+1,0,1).clip(0,1)   # silencio para "me siento engañado"
g=(.2-.11*h)*corte;g[:int(.3*SR)]*=np.linspace(0,1,int(.3*SR));g[-int(.8*SR):]*=np.linspace(1,0,int(.8*SR))
x=v*.9+m*g[:,None]+fx*.4;x/=max(1,abs(x).max())/.98
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
