# Acorta las pausas largas de la voz (>=0.4 s quedan en 0.3 s) y la acelera 5 %. Ajusta los tiempos de las palabras igual.
# Uso: python3 ajusta-voz.py voz-elevenlabs.mp3 palabras-elevenlabs.json voz.mp3 palabras.json
import json,subprocess,numpy as np,sys
SR=44100;VEL=1.05;W=json.load(open(sys.argv[2]))
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
h=int(.01*SR);db=20*np.log10(np.array([np.sqrt((a[i:i+h]**2).mean()) for i in range(0,len(a)-h,h)])+1e-9);q=db<-42
cortes=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]:j+=1
        s,t=i*.01,j*.01
        if t-s>=.4 and s>.5:m=(s+t)/2;r=(t-s)-.3;cortes.append((m-r/2,m+r/2))
        i=j
    else:i+=1
partes=[];p=0;x=int(.008*SR)
for s,t in cortes:
    partes.append(a[p:int(s*SR)]);p=int(t*SR)
partes.append(a[p:])
out=partes[0]
for seg in partes[1:]:   # fundido corto en cada unión
    f=np.linspace(0,1,x);out=np.concatenate([out[:-x],out[-x:]*(1-f)+seg[:x]*f,seg[x:]])
def mapa(t):
    q=t-sum(min(max(t-s,0),u-s) for s,u in cortes);return q/VEL
W2=[[w,round(mapa(s),3),round(mapa(e),3)] for w,s,e in W]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=tempo={VEL}:formant=preserved','-ar',str(SR),'-c:a','libmp3lame','-b:a','192k',sys.argv[3]],input=out.astype(np.float32).tobytes(),check=True)
json.dump(W2,open(sys.argv[4],'w'),ensure_ascii=False)
print(len(cortes),'pausas acortadas',round(sum(u-s for s,u in cortes),2),'s; nueva fin',W2[-1])
