# Mezcla del reto de armado: voces del crudo niveladas pieza por pieza + música (120 pulsos por minuto) + efectos.
# Uso: python3 mezcla.py <video crudo> <tiempos.json> <mix.wav>
import subprocess,sys,json,numpy as np,wave
SR=44100;RAW,TJ,OUT=sys.argv[1:4]
PL=json.load(open(TJ));T={k:v['t'] for k,v in PL['T'].items()};D={k:v['d'] for k,v in PL['T'].items()};TOTAL=PL['total'];N=int(round(TOTAL*SR));YA=T['r1']
db=lambda x:20*np.log10(max(float(x),1e-9))
def rd(f,af=None,ss=None,t=None):
    c=['ffmpeg','-v','error']+(['-ss',f'{ss:.4f}'] if ss is not None else [])+(['-t',f'{t:.4f}'] if t else [])+['-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-']
    return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def filtra(x,af):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-af',af,'-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True)
    return np.frombuffer(p.stdout,np.float32).reshape(-1,2).astype(np.float64)
def niveles(x):
    m=x.mean(1);n=int(.02*SR);return np.sqrt((m[:len(m)//n*n].reshape(-1,n)**2).mean(1)+1e-12)
def fundido(x,a,b):
    a,b=int(a*SR),int(b*SR);x[:a]*=np.linspace(0,1,a)[:,None];x[-b:]*=np.linspace(1,0,b)[:,None]

# ---------- VOCES ----------
OBJ=-15     # nivel al que queda cada pieza (percentil 95 de su volumen)
COMP='acompressor=threshold=-24dB:ratio=3:attack=6:release=120:makeup=1'
v=np.zeros((N,2));print('pieza      tipo   ruido  ganancia  queda  dura')
for p in PL['voz']:
    a,b=p['a'],p['b'];a0=max(0,a-.4);x=rd(RAW,None,a0,b-a0+.4)
    if p['tipo']=='lejos':     # toma lejos del micrófono: se le saca ruido de fondo y se le da presencia
        nf=int(np.clip(round(db(np.percentile(niveles(x),10))+4),-70,-30))
        y=filtra(x,f'highpass=f=110,afftdn=nr=14:nf={nf}:tn=0,equalizer=f=3200:t=q:w=1.4:g=3,{COMP}')
    else:nf=0;y=filtra(x,f'highpass=f=90,{COMP}')
    i=int(round((a-a0)*SR));y=y[i:i+int(round((b-a)*SR))].copy();fundido(y,.012,.03)
    if p['tempo']!=1:y=filtra(y,f"atempo={p['tempo']}")
    g=10**((OBJ+p['db']-db(np.percentile(niveles(y),95)))/20);y*=g;y=np.tanh(y/.95)*.95
    i=int(round(p['v']*SR));y=y[:N-i];v[i:i+len(y)]+=y
    print(f"{p['n']:10s} {p['tipo']:6s} {nf:5d}  {db(g):+7.1f}  {db(np.percentile(niveles(y),95)):6.1f}  {len(y)/SR:5.2f}")
def sv(n,s):
    p=[q for q in PL['voz'] if q['n']==n][0];return p['v']+(s-p['a'])/p['tempo']

# ---------- EFECTOS ----------
fx=np.zeros((N,2));GOLPE=('pop','chime','vine','campana','notification')
def pon(n,t,vol,dur=None):
    a=rd(f'sfx/{n}.mp3');a/=abs(a).max();pk=np.abs(a).max(1)
    p=int(np.argmax(pk>.7)) if n in GOLPE or n.startswith('impact') else int(np.argmax(pk>.12)) if n.startswith('cuenta') else 0
    if n.startswith('impact'):dur=dur or .8;a[p:]*=np.exp(-np.arange(len(a)-p)/(.16*SR))[:,None]
    if dur:a=a[:p+int(dur*SR)].copy();k=min(len(a),int(.08*SR));a[-k:]*=np.linspace(1,0,k)[:,None]
    i=int(t*SR)-p
    if i<0:a=a[-i:];i=0
    a=a[:N-i];fx[i:i+len(a)]+=a*vol
FIN=T['fin']+2.31;GAN=sv('final',96.26);AUM=sv('final',98.84);CHU=sv('final',99.3)
pon('whoosh',.02,.3);pon('pop',.06,.3)                                                    # título
for m in('g1','g2','g3'):pon('whoosh-short',T[m]-.04,.2)                                   # destellos de la carrera
pon('vine',T['david']+.02,.55);pon('vine',T['alberto']+.1,.55)                             # placas de los jugadores
pon('whoosh',T['vs']-.03,.35);pon('impact-bass-2',T['vs']+.133,.75,1.1)                    # VS
for i,n in enumerate(('tres','dos','uno')):pon('cuenta-'+n,T['cuenta']+i*.5,.8);pon('impact-bass-1',T['cuenta']+i*.5,.5)
pon('cuenta-ya',YA,.85);pon('impact-bass-2',YA,.6,1.0);pon('campana',YA+.03,.5)            # ¡YA! con campana
pon('boing',T['r5f'],.55);pon('pop',T['r5f']+.16,.25)                                      # el cilindro al revés
pon('pop',T['r10']+.15,.25)                                                                # último ajuste
pon('impact-bass-1',T['listo'],.6);pon('chime',T['listo']+.02,.35,1.4);pon('aplauso',T['listo']+.12,.25,1.7);pon('pop',T['listo']+.5,.22)
pon('tictac',T['espera']+.12,.7,2.0);pon('tictac',T['espera']+2.12,.7,.85)                 # don Alberto esperando
pon('rapido',T['rapido'],.3);pon('fah',T['rapido']+.5,.4,1.35)                             # cámara rápida + el "fa" (uno solo y bajito)
pon('pop',T['david2']+.05,.25);pon('impact-bass-1',T['david2']+.55,.45);pon('chime',T['david2']+.57,.25,1.2)
pon('sparkle',GAN,.3);pon('aplauso',GAN+.05,.3,2.2)                                        # ganador
pon('caja',AUM+.05,.6);pon('parrilla',CHU+.3,.4,1.5)                                      # aumento y churrasco
pon('notification',T['fin']+.12,.7,1.8)                                                    # solicitud de premio
pon('whoosh',FIN-.06,.3);pon('pop',FIN+.05,.3);pon('pop',FIN+.4,.25)                       # placa final

# ---------- MÚSICA ----------
# intro: un tramo del tema con filtro (suena "lejos") y se apaga antes de la cuenta; en el ¡YA! el tema arranca de cero, con su primer golpe;
# se corta para "aumento y churrasco" y vuelve con la notificación, calzado para que el final del tema coincida con el final del video.
m0=rd('musica.mp3');m0/=abs(m0).max();FINTEMA=59.35
def tramo(src,desde,t0,t1):     # pone src (arranca en el segundo `desde` del tema) entre t0 y t1 del video
    o=np.zeros((N,2));i0,i1=int(t0*SR),min(N,int(t1*SR));j=int(desde*SR);n=min(i1-i0,len(src)-j);o[i0:i0+n]=src[j:j+n];return o
t=np.arange(N)/SR;rampa=lambda a,d:np.clip((t-a)/d,0,1)
e=np.abs(v).max(1);k=int(.25*SR);c=np.concatenate([[0],np.cumsum(e)]);h=np.clip((c[np.minimum(np.arange(N)+k,N)]-c[np.maximum(np.arange(N)-k,0)])/(2*k)/.05,0,1)   # 1 donde hay voz
mi=tramo(filtra(m0[int(24*SR):int(36*SR)],'lowpass=f=900,lowpass=f=900'),0,0,T['cuenta'])*((.33-.2*h)*rampa(0,.3)*(1-rampa(T['van']+.25,.55)))[:,None]
baja=lambda a,b,q:1-q*rampa(a,.15)*(1-rampa(b-.15,.15))     # la música baja entre a y b para que se oiga el efecto
espera=baja(T['espera'],T['rapido'],.7)*baja(T['r5f'],T['r6'],.45)*baja(T['rapido'],T['david2'],.3)
mr=tramo(m0,0,YA-.02,T['churrasco'])*((.30-.21*h)*espera*(1-rampa(T['churrasco']-.16,.12)))[:,None]
mb=tramo(m0,FINTEMA-(TOTAL-.35)+T['fin'],T['fin'],TOTAL)*(.30*rampa(T['fin']+.45,.5)*(1-rampa(TOTAL-.12,.12)))[:,None]
m=mi+mr+mb
x=v*.9+m+fx*.4;pk=abs(x).max();x/=max(1,pk/.98)
w=wave.open(OUT,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
# ---------- control ----------
r=lambda z,a,b:db(np.sqrt((z[int(a*SR):int(b*SR)]**2).mean()))
print(f'pico antes de normalizar {pk:.2f} | total {TOTAL} s')
print('tramo                 voz  música efectos mezcla')
for n,a,b in [('gancho',0,T['son']),('concursantes',T['son'],T['vs']),('VS',T['vs'],T['van']),('cuenta',T['cuenta'],YA),('¡YA!',YA,YA+1.4),('aclaratoria 1',sv('a',10.58),sv('d',19.1)),('chiste',T['r5f'],T['r6']),
              ('aclaratoria 2',sv('e',19.64),sv('g',31.14)),('último ajuste',T['r10'],T['listo']),('listo',T['listo'],T['espera']),('espera',T['espera'],T['rapido']),('rápido',T['rapido'],T['david2']),('David listo',T['david2'],T['ganador']),
              ('ganador',T['ganador'],T['churrasco']),('aumento',T['churrasco'],T['risa']),('risa',T['risa'],T['fin']),('notificación',T['fin'],FIN),('placa final',FIN,TOTAL)]:
    print(f'{n:16s} {r(v*.9,a,b):7.1f} {r(m,a,b):7.1f} {r(fx*.4,a,b):7.1f} {r(x,a,b):7.1f}')
