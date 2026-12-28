# uso: bash motor/ver.sh CARPETA [frac] : dos fotos por toma (o las que digan) en rejillas de 24
d=$1; M=motor2 bash motor/build.sh $d || exit 1; rm -f $d/sh/*.jpg
for i in 0 1 2 3;do SW=1 node motor/render.cjs $d sheet $i 4 ${2:--} > /tmp/t$i.log 2>&1 & done; wait; grep -hi err /tmp/t?.log|sort|uniq -c
rm -f /tmp/G_$d*.jpg; ls $d/sh/*.jpg > /tmp/l_$d; n=0; split -l 24 -d /tmp/l_$d /tmp/l_${d}_
for f in /tmp/l_${d}_*; do a=(); F="";S="";L="";n=0; while read j; do t=$(basename $j .jpg); a+=(-i $j); F+="[$n]scale=250:-1,drawtext=text='$t':fontsize=26:fontcolor=white:box=1:boxcolor=black:x=4:y=4[s$n];"; S+="[s$n]"; L+="$((n%8*250))_$((n/8*444))|"; n=$((n+1)); done < $f; [ $n -gt 1 ] && ffmpeg -v error -y "${a[@]}" -filter_complex "$F${S}xstack=inputs=$n:layout=${L%|}:fill=black" -frames:v 1 /tmp/G_${d}_${f##*_}.jpg; done; rm /tmp/l_${d}*; ls /tmp/G_$d*
