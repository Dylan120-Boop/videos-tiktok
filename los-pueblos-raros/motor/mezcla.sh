# uso: bash motor/mezcla.sh carpeta  -> carpeta/audio.wav (voz + música que baja al hablar + efectos)
M=$1/mus.wav; F=$1/fx.wav; [ -f $M ] || M=$1/mus.flac; [ -f $F ] || F=$1/fx.flac
D=$(tr -dc 0-9. < $1/dur.json)
ffmpeg -v error -y -i $1/voz.mp3 -i $M -i $F -filter_complex "[0:a]aresample=44100,aformat=channel_layouts=stereo,highpass=f=70,loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,apad=whole_dur=$D,asplit=3[v][k][k2];[1:a]aecho=.8:.5:90|190:.25|.15,volume=${2:-.6}[m];[m][k]sidechaincompress=threshold=.03:ratio=4:attack=15:release=350[md];[2:a]aecho=.8:.4:60:.15,volume=${3:-.6}[f];[f][k2]sidechaincompress=threshold=.06:ratio=2.5:attack=5:release=120[fd];[v][md][fd]amix=3:normalize=0,atrim=0:$D" -ar 44100 $1/audio.wav
ffmpeg -hide_banner -i $1/audio.wav -af ebur128=framelog=quiet:peak=true -f null - 2>&1 | grep -E "I:|Peak:"
for f in $1/voz.mp3 $M; do ffmpeg -hide_banner -i $f -af volumedetect -f null - 2>&1 | grep mean; done
