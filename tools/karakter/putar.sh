. ./k.sh; c=$1; O=O_$c; T="keeps the same pose and slowly rotates in place on the spot"
P="arms and held weapon stay in the same position relative to the body. Smooth steady turn, feet on the same ground line."; [ $c = l ] && P="arms stay relaxed at the sides. Smooth steady turn, feet on the same ground line."
g $c p_SE S 2 "The ${!O} $T, turning from the front view toward the right side of the frame until a three-quarter front view, $P" &
g $c p_SW S 2 "The ${!O} $T, turning from the front view toward the left side of the frame until a three-quarter front view, $P" &
g $c p_NE N 2 "The ${!O}, seen from behind, $T, turning from the back view toward the right side of the frame until a three-quarter back view, $P" &
g $c p_NW N 2 "The ${!O}, seen from behind, $T, turning from the back view toward the left side of the frame until a three-quarter back view, $P" &
wait; lembar p_$c.jpg 133 15 $c/p_SE $c/p_SW $c/p_NE $c/p_NW
