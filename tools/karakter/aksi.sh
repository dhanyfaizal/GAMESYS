. ./k.sh; K_k=${K_k/right hand/hand}; K_i=${K_i/right hand/hand}
R="Facing right the whole time."; c=$1; f="No opponent visible, no slash trails, no effects."
if [ $c = l ]; then
g l siaga dasar 3 "The young woman stays in the fighting stance, bouncing lightly on the knees and breathing, fists up, alert, headscarf end sways, steady loop. The feet stay in place. $R" &
g l jab dasar 2 "The young woman throws one fast straight punch forward to the right at head height with the front fist, arm fully extended, shoulder and hip turning into it, the other fist stays at the chin. The punch is held extended. $R $f" &
g l tendang dasar 2 "The young woman lifts the rear knee and snaps a powerful front kick forward to the right at waist height, leg fully extended, fists up, balanced on the standing leg. The kick is held extended. $R $f" &
g l jurus dasar 2 "The young woman pushes both open palms straight forward to the right with full force, arms fully extended, leaning into the front leg, jacket and headscarf blown back. The pose is held. $R $f" & wait
g l tangkis dasar 2 "The young woman raises both forearms together vertically in front of the face in a tight defensive block, knees sinking, bracing. The block is held. $R $f" &
g l hindar dasar 2 "Both feet stay planted on the ground. The young woman bends the knees and leans the torso and head far backward to the left, away from a punch, fists still up, and holds this leaning back pose. $R $f" &
g l jongkok dasar 2 "The young woman sinks straight down into a deep low crouch on one knee, fists still guarding the face, and holds the low crouch. $R" &
g l terkena dasar 2 "A heavy punch from an invisible force hits the young woman in the stomach: the body folds forward sharply, eyes squeezed shut, mouth closed, arms pulled to the belly, knees buckle. The bent pose is held. $R $f" & wait
g l lompat lompat 3 "The young woman bends the knees deep, then jumps straight up high into the air with both knees tucked, falls back down and lands on both feet with bent knees. $R" &
g l jatuh jatuh 3 "The young woman is knocked out: the head jerks back, the knees give way and the whole body falls backward to the left, landing flat on the back on the ground, arms and legs drop flat, eyes closed, then lies completely still. $f" &
g l menang depan 3 "Facing the camera, the young woman throws one fist high up into the air in victory with a big happy smile, then pumps the raised fist happily." &
g l bicara depan 4 "Facing the camera, the young woman talks in a friendly way to the viewer: the mouth opens and closes naturally while speaking, small nods, one hand gestures at chest height, eyes blink." & wait
else
[ $c = k ] && { O="stone knight"; S="the rune sword"; } || { O="lava demon"; S="the burning sword"; }
g $c siaga dasar 3 "The $O stays in the battle stance, breathing heavily, shoulders rising and sinking, knees flexing slightly, $S swaying a little, ready to strike, steady loop. The feet stay in place. $R" &
g $c tebas1 dasar 2 "The $O swings $S in one fast heavy diagonal slash from above down to the lower right front, whole body turning into the blow, and ends in a low lunge with the blade pointing forward and down to the right. The end pose is held. $R $f" &
g $c tangkis dasar 2 "The $O brings $S in front of the body as a shield, the blade upright in front of the face, both hands bracing it, knees sinking, resisting a heavy blow. The block is held. $R $f" &
g $c hindar dasar 2 "The $O steps back with one foot and leans the torso far backward to the left to dodge an attack, $S held close to the body, and holds this leaning back pose. $R $f" & wait
g $c jongkok dasar 2 "The $O sinks straight down onto one knee into a low crouch, lowering $S in front of the body, head bowed slightly, and holds the kneeling pose. $R $f" &
g $c terkena dasar 2 "A heavy blow from an invisible force hits the $O in the stomach: the body folds forward sharply in pain, head drops, knees buckle, $S sinks low. The bent pose is held. $R $f" &
g $c jurus dasar 3 "The $O raises $S high above the head with both hands, tip pointing up, then drops down on one knee and slams the sword straight down, stabbing the tip into the ground in front on the right, both hands on the grip. The kneeling pose with the sword stuck in the ground is held. $R $f" &
g $c lompat lompat 3 "The $O bends the knees deep, then jumps straight up high into the air with both knees tucked, $S in hand, falls back down and lands heavily on both feet with bent knees. $R $f" & wait
g $c jatuh jatuh 3 "The $O is defeated: the head jerks back, the knees give way and the whole body falls backward to the left, landing flat on the back on the ground, $S drops from the hand beside the body, then lies completely still. $f" &
g $c menang depan 3 "Facing the camera, the $O raises $S high up into the air in victory with one hand, blade pointing straight up, chest out, proud." &
[ $c = k ] && g k bicara depan 4 "Facing the camera, the stone knight speaks calmly to the viewer: the helmet nods slightly, the glowing eyes pulse, the free left hand gestures at chest height with an open palm. The sword hand stays still, sword tip on the ground." &
[ $c = i ] && g i bicara depan 4 "Facing the camera, the lava demon speaks threateningly to the viewer: the glowing jaws open and close while speaking, the head tilts, the free clawed hand gestures at chest height, fire flickers. The sword hand stays still." & wait
fi; echo $c TAMAT
