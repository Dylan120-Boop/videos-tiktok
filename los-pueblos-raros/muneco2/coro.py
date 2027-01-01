# la gente cuenta: copias de cada número con otro tono y pequeño retraso -> coro.wav
import json,subprocess
W=json.load(open('w.json'));N=['una','dos','siete','ocho','nueve','diez','once','doce']
n=lambda s:''.join(c for c in s.lower() if c.isalpha())
T=[];
for q in N:
    c=[w for w in W if n(w[0])==q and w[1]>33];T.append(c[0])
fl=[];L=[];k=0
for w in T:
    for r,d in[(.78,.02),(.88,.07),(1.18,.04),(1.32,.09),(1.45,.0)]:
        fl.append(f"[0:a]atrim={max(0,w[1]-.04):.3f}:{w[2]+.12:.3f},asetpts=PTS-STARTPTS,aresample=44100,asetrate={int(44100*r)},atempo={1/r:.4f},aresample=44100,adelay={int((w[1]-.04+d)*1000)}:all=1[a{k}]");L.append(f'[a{k}]');k+=1
open('coro.txt','w').write(';'.join(fl)+';'+''.join(L)+f"amix={k}:normalize=0,highpass=f=250,aecho=.8:.6:90|170:.35|.2,volume=.32,pan=stereo|c0=c0|c1=c0[o]")
subprocess.run(['ffmpeg','-v','error','-y','-i','voz2.wav','-filter_complex_script','coro.txt','-map','[o]','coro.wav'],check=True)
