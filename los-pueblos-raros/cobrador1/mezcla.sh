# bash cobrador1/mezcla.sh : susurros + efectos, y mezcla final en audio.wav
cd cobrador1; [ -f voz_orig.mp3 ] || mv voz.mp3 voz_orig.mp3; [ -f fx0.wav ] || mv fx.wav fx0.wav
ffmpeg -v error -y -i voz2.wav -b:a 256k voz.mp3
P="aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-20:TP=-3,aresample=44100"
c(){ echo "[s$1]asetrate=44100*$2,aresample=44100,atempo=$3,stereotools=balance_out=$4,adelay=$5:all=1,volume=$6[c$1];"; }
ffmpeg -v error -y -i fx0.wav -i susurro.mp3 -filter_complex "[1:a]atrim=0:1.15,$P,afade=t=out:st=1:d=0.12,asplit=7[s0][s1][s2][s3][s4][s5][s6];
$(c 0 1 1 -.6 56560 .8)$(c 1 .84 1.1 .7 56690 .8)$(c 2 1.18 .9 -.2 56840 .6)$(c 3 .72 1.2 .3 57020 .8)$(c 4 .93 1 -.8 57260 .5)$(c 5 1 1 0 83000 1.5)$(c 6 .7 1.3 0 83060 .9)
[0:a][c0][c1][c2][c3][c4][c5][c6]amix=8:normalize=0:duration=first,alimiter=limit=.95:level=0" fx.wav
cd ..; bash motor/mezcla.sh cobrador1 ${1:-.8} ${2:-.7}
