from faster_whisper import WhisperModel
import wave,numpy as np,json,difflib,re,unicodedata
S="""En este pueblo, cada mentira te hace más alto. Un niño dijo que el perro se comió su tarea, y atravesó el techo de la escuela. Los pescadores ya no entran en sus botes. Y los novios se miden antes de casarse. El más alto de todos es el cura. Más alto que su propia iglesia. Y nadie le habla. Yo nunca había mentido. Era el más bajito. Así que un día subí al campanario y le pregunté: ¿Qué mentira tan grande dijo? No fue una, me dijo. Fueron muchas chiquitas. A doña Rosa le dijo que su esposo no sufrió. A Tomás, que su perro se fue a vivir al campo. Y a mi abuela, que mañana iba a estar mejor. El cura no era el más mentiroso. Era el que más nos cuidaba. Esa noche, mi mamá me sirvió su sopa. ¿Está rica? Riquísima, le dije. Y me golpeé la cabeza con la lámpara.""".split()
w=wave.open('v16.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
s,_=WhisperModel('small',compute_type='int8').transcribe(a,language='es',word_timestamps=True)
W=[x for q in s for x in q.words]
n=lambda t:re.sub(r'\W','',unicodedata.normalize('NFD',t.lower()))
A=[n(x) for x in S];B=[n(x.word) for x in W];out=[None]*len(S)
for op,i,j,k,l in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if op!='equal':print(op,S[i:j],[x.word for x in W[k:l]])
    for q in range(i,j):
        if l>k:
            r=(q-i)*(l-k)/(j-i);z=W[k+min(int(r),l-k-1)];out[q]=[S[q],round(z.start,2),round(z.end,2)]
for i,o in enumerate(out):
    if not o:out[i]=[S[i],out[i-1][2],out[i-1][2]+.1]
json.dump(out,open('w.json','w'),ensure_ascii=False)
print(' '.join(f"{a}@{b}" for a,b,c in out))
