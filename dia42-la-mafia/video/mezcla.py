# Mezcla voz + música (baja sola bajo la voz) + efectos. Uso: python3 mezcla.py <carpeta sfx> <salida.wav>
import subprocess,sys,numpy as np,wave
SR=44100;T=71.8;N=int(SR*T);D=sys.argv[1]
def rd(f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2);return a.copy()
fx=np.zeros((N,2))
def pon(n,t,v):
    a=rd(f'{D}/{n}.mp3');a/=abs(a).max();m=np.abs(a).max(1);p=int(np.argmax(m>.7));i=int(t*SR)-p
    if i<0:a=a[-i:];i=0
    a=a[:N-i];fx[i:i+len(a)]+=a*v
for n,t,v in [('impact-bass-1',.05,.35),('whoosh',3.95,.3),('whoosh-short',7.5,.3),('impact-bass-1',8.68,.6),('impact-bass-1',9.36,.6),('impact-bass-1',11.47,.5),('whoosh',12.6,.22),('whoosh-short',14.85,.2),('whoosh-short',15.18,.2),
 ('click',16.6,.2),('whoosh-short',18.25,.2),('whoosh',22.3,.25),('pop',25.95,.3),('pop',26.67,.3),('pop',27.47,.3),('impact-bass-1',28.8,.45),('whoosh',29.6,.28),('impact-bass-1',37.3,.5),('whoosh-short',38.6,.25),('pop',40.2,.25),
 ('impact-bass-1',41.5,.3),('whoosh',42.6,.25),('click',44,.3),('click',44.45,.25),('whoosh',48.9,.25),('click',50.45,.4),('whoosh-short',51.75,.25),('whoosh-short',53.05,.25),('click',54.47,.5),('impact-bass-1',55.3,.3),('whoosh',56.6,.22),
 ('pop',57.95,.25),('pop',58.7,.25),('pop',59.65,.25),('impact-bass-1',64.15,.35),('notification',66.65,.2),('impact-bass-1',69.25,.4)]: pon(n,t,v)
for i,(a,n) in enumerate([(30.1,12),(30.55,14),(31.2,12),(32.4,12),(34.2,14),(36.05,12)]):
    for k in range(0,n,2): pon('key-press',a+k*.036,.1)
voz=rd('voz.mp3')[:N];v=np.zeros((N,2));v[:len(voz)]=voz;v/=abs(v).max()
m=rd('musica.mp3')[:N];m/=abs(m).max()
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)
g=.36-.23*h;g[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))
x=v*.85+m*g[:,None]+fx*.42
x/=max(1,abs(x).max())/.98
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
r=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);print('voz',r(v*.85),'música',r(m*g[:,None]),'efectos',r(fx*.42))
