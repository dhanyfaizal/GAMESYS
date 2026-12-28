. ./k.sh; c=$1; O=O_$c; [ $c != l ] && K_k=${K_k/right hand/hand} && K_i=${K_i/right hand/hand}
T="keeps the same pose and slowly rotates in place on the spot"; P="arms stay in the same position relative to the body. Smooth steady turn, feet on the same ground line."
g $c c_SE Sm 2 "The ${!O} $T, turning from the front view toward the left side of the frame until a three-quarter front view, $P" &
g $c c_NW Nm 2 "The ${!O}, seen from behind, $T, turning from the back view toward the right side of the frame until a three-quarter back view, $P" &
wait; for a in SE NW; do ffmpeg -v error -y -i $c/c_$a.mp4 -vf hflip -c:v libx264 -crf 10 -pix_fmt yuv420p $c/m_$a.mp4; done
