# bash cobrador2/mezcla.sh : grito de la chica + efectos, y mezcla final en audio.wav
cd cobrador2; [ -f fx0.wav ] || mv fx.wav fx0.wav
ffmpeg -v error -y -i voz2.wav -b:a 256k voz.mp3
ffmpeg -v error -y -i fx0.wav -i grito.mp3 -filter_complex "[1:a]atrim=0.1:2.4,asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-13:TP=-1.5,aresample=44100,highpass=f=220,aecho=.8:.5:70|160:.3|.18,adelay=58720:all=1,volume=1.5[g];[0:a][g]amix=2:normalize=0:duration=first,alimiter=limit=.95:level=0" fx.wav
cd ..; bash motor/mezcla.sh cobrador2 ${1:-1} ${2:-.8}
