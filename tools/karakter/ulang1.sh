. ./k.sh; K_k=${K_k/right hand/hand}; K_i=${K_i/right hand/hand}; R="Facing right the whole time."; f="No opponent visible, no slash trails, no effects."; c=$1
[ $c = k ] && { O="stone knight"; S="the rune sword"; } || { O="lava demon"; S="the burning sword"; }
g $c tangkis2 dasar 2 "The $O immediately pulls $S down in front of the chest and turns the blade sideways like a horizontal bar, one hand on the grip and the other hand pushing against the flat blade, crouching low behind it with bent knees to stop a heavy blow. The defensive pose is held. $R $f" &
g $c hindar2 dasar 2 "The $O immediately takes one long step backward to the left with a deep backward lean, the head and chest thrown far back, the front leg stretched out straight, dodging. The leaning back pose is held. $R $f" &
g $c lompat2 lompat2 3 "The $O crouches, then leaps straight up into the air, knees tucked, holding $S up in the same hand the whole time, then falls down and lands heavily with bent knees in the same battle stance. $R $f" &
g $c tebas2 t2 2 "The $O swings $S in one fast powerful rising slash from the low right upward, the blade travels up in a big arc until it points straight up high above the head, the whole body stretching up with the blow. The end pose is held. $R $f" & wait
[ $c = k ] && g k jurus2 dasar 2 "The stone knight swings the single rune sword down in a huge two-handed overhead smash, chopping the blade into the ground in front on the right, the body bending deep forward with bent knees. The blade tip stays buried in the ground at the end. $R $f"
echo TAMAT
