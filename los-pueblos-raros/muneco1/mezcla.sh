# bash muneco1/mezcla.sh : coro que cuenta + efectos, y mezcla final en audio.wav
cd muneco1; python3 coro.py; ffmpeg -v error -y -i voz2.wav -b:a 256k voz.mp3
ffmpeg -v error -y -i fx0.wav -i coro.wav -filter_complex "[0:a][1:a]amix=2:normalize=0:duration=first,alimiter=limit=.95:level=0" fx.wav
cd ..; bash motor/mezcla.sh muneco1 ${1:-1} ${2:-.8}
