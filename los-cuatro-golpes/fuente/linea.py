# voz.mp3 -> w.json (tiempos por palabra) + voz_t.wav con pausas insertadas
import subprocess,wave,numpy as np,json,difflib,re,unicodedata
from faster_whisper import WhisperModel
S="""En este pueblo, si tocan tu puerta tres veces, abre. Si tocan cuatro... escóndete. Tres golpes son de un vecino. El cuarto es de la Visita. Sale cuando se apaga el último farol. Y copia la voz de quien más extrañas. Don Julio escuchó a su esposa. Abrió. Al otro día solo quedaba su sombrero. La panadera escuchó a su hijo. Desde entonces nadie hace pan. Por eso aquí aprendemos a contar antes que a hablar. Pero yo tengo un problema. Escucho con un solo oído. Y a veces se me pierde un golpe. Papá me enseñó un truco. Pon la mano en la puerta, Nico. La madera no miente. Una noche, papá salió a prender el farol. Y no volvió. Mamá sigue poniendo tres platos, por si acaso. Anoche, el farol se apagó otra vez. Y tocaron mi puerta. Nico, soy papá. Ábreme, hace frío. Era su voz. Pero yo había escuchado cuatro golpes. Iba a esconderme. Entonces me acordé del truco. Puse la mano en la puerta. Toca otra vez, le dije. La madera tembló tres veces. Solo tres. Abrí. Era él. Flaco, lleno de barro, con el farol en la mano. Lo abracé fuerte. Pero papá no me abrazó. ¿Cuántos golpes escuchaste?, me preguntó. Cuatro, le dije. Papá miró hacia la casa. Hijo... yo toqué tres. El cuarto golpe venía de adentro. Y en la cocina, mamá ya estaba poniendo la mesa. Cuatro platos.""".split()
subprocess.run('ffmpeg -v error -y -i voz.mp3 -ac 1 -ar 16000 v16.wav && ffmpeg -v error -y -i voz.mp3 -ac 1 -ar 44100 v44.wav',shell=True,check=True)
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
W=[x for q in WhisperModel('small',compute_type='int8').transcribe(rd('v16.wav'),language='es',word_timestamps=True)[0] for x in q.words]
n=lambda t:re.sub(r'\W','',unicodedata.normalize('NFD',t.lower()));A=[n(x) for x in S];B=[n(x.word) for x in W];o=[None]*len(S)
for op,i,j,k,l in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if op!='equal':print(op,S[i:j],[x.word for x in W[k:l]])
    for q in range(i,j):
        if l>k:z=W[k+min(int((q-i)*(l-k)/(j-i)),l-k-1)];o[q]=[S[q],float(z.start),float(z.end)]
for i in range(len(o)):
    if not o[i]:o[i]=[S[i],o[i-1][2],o[i-1][2]+.1]
# pausas (s) tras la frase que termina en ...
G={'tocaron mi puerta.':3.0,'Toca otra vez, le dije.':1.9,'yo toqué tres.':.9,'venía de adentro.':1.3,'Solo tres.':.35,'Pero papá no me abrazó.':.3,'Cuatro platos.':2.6}
v=rd('v44.wav');sr=44100;out=[];pos=0;add=0;R=[];txt=' '.join(S);c=0;cut={}
for i,(w,a,b) in enumerate(o):
    c+=len(w)+1
    for g,d in G.items():
        if txt[:c-1].endswith(g):cut[i]=d
for i,(w,a,b) in enumerate(o):
    R.append([w,round(a+add,2),round(b+add,2)])
    if i in cut:
        nx=o[i+1][1] if i+1<len(o) else len(v)/sr
        lo,hi=int((b-.02)*sr),max(int(nx*sr),int((b+.05)*sr));hi=min(hi,len(v));h=441;e=[np.abs(v[k:k+h]).mean() for k in range(lo,max(hi-h,lo+1),h)];p=min(lo+int(np.argmin(e))*h,len(v))
        if i+1==len(o):p=len(v)
        f=v[pos:p].copy();out+=[f,np.zeros(int(cut[i]*sr),np.float32)];pos=p;add+=cut[i]
out.append(v[pos:]);v=np.concatenate(out)
w=wave.open('voz_t.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((v*32000).astype('<i2').tobytes());w.close()
json.dump(R,open('w.json','w'),ensure_ascii=False);json.dump({'dur':round(len(v)/sr,2)},open('dur.json','w'))
print(len(v)/sr);print(' '.join(f"{a}@{b}" for a,b,_ in R))
