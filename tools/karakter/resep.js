// resep tiap gerakan: [klip, frame] ; V = skala klip terhadap gambar dasar dan titik pijaknya
const urut=(v,...f)=>f.map(n=>[v,n]);const u=urut;
exports.SK={k:.478,i:.627,l:.367};
exports.V={k:{t3c:[.48,170,1200],mundur:[.544,400,1200],jalan_W:[.72,420,1200],dasar:[.68,200,1200],siap4:[.8,260,1200],t2:[.612,170,1200],t3:[.441,150,1200],lompat2:[.464,260,1220],j4:[.72,260,1200],depan:[.72,330,1200],jatuh:[.496,830,630],rebah:[.496,864.5,639]},i:{t3c:[.464,170,1200],dasar:[.68,232,1200],siap4:[.8,260,1200],t2:[.612,170,1200],t3b:[.576,170,1200],lompat2:[.48,280,1220],depan:[.8,336,1200],jatuh2:[.528,480,630]},l:{dasar:[.731,270,1200],jauh:[.585,190,1200],mundur:[.645,400,1200],lompat:[.619,290,1200],depan:[.78,336,1200],jatuh:[.499,850,630]}};
// klip -> dasar yang dipakai
exports.D={k:{tebas3c:'t3c',hindar3:'mundur',siaga:'dasar',tebas1:'dasar',tangkis2:'dasar',hindar2:'dasar',jongkok:'dasar',terkena:'dasar',tebas2:'t2',tebas3:'t3',jurus3:'j4',menang:'depan',bicara:'depan',lompat2:'lompat2',siap4:'siap4',jatuh:'jatuh',rebah:'rebah',jalan_W:'jalan_W'},i:{tebas1b:'t3c',tebas3c:'t3c',siaga:'dasar',tebas1:'dasar',hindar2:'dasar',jongkok:'dasar',terkena:'dasar',jurus:'dasar',tebas2:'t2',tebas3b:'t3b',tangkis4:'siap4',menang:'depan',bicara:'depan',lompat2:'lompat2',jatuh2:'jatuh2'},l:{siaga:'dasar',jab:'dasar',jurus:'dasar',jongkok:'dasar',terkena:'dasar',tendang2:'jauh',hindar2:'mundur',tangkis2:'mundur',lompat:'lompat',menang:'depan',bicara:'depan',jatuh:'jatuh'}};
exports.R={
k:{siaga:{fps:10,ulang:1,f:u('siaga',0,3,6,9,12,15,18,15,12,9,6,3)},
combo:{fps:18,f:[...u('tebas1',0,5,9,12,26,28,32,40,48),...u('tebas2',0,4,8,22,26,34,44),...u('tebas3c',2,6,8,10,12,14,16,16,16,16,16,11,7,4,0)]},
tangkis:{fps:15,f:u('tangkis2',0,4,8,11,13,14,14,14,14,14,13,11,8,4)},hindar:{fps:16,f:u('hindar3',0,5,8,10,12,14,17,20,24,28,28,16,12,8,4)},jongkok:{fps:16,f:u('jongkok',0,6,9,12,15,18,20,22,24)},
terkena:{fps:15,f:u('terkena',0,17,20,23,26,29,31,32,32,32,28,23,18)},jurus:{fps:14,f:[...u('siap4',30,24,21,7,3),...u('jurus3',4,8,11,14,17,20,24,27,30,36,44,54,64,70,70),...u('siap4',4,8,21,25,32)]},
lompat:{fps:15,f:u('lompat2',0,3,5,7,8,10,12,15,18,22,26,29,32,40,44,48,53)},menang:{fps:12,f:u('menang',0,3,6,17,20,23,28,34,42,50,58,66)},bicara:{fps:10,ulang:1,cari:[36,64,18,20],v:'bicara'},
jatuh:{fps:15,f:[...u('jatuh',2,6,8,10,12,14,16,18,20,22,26,32,40),...u('rebah',20,25,29,33,37,43,50,55)]}},
i:{siaga:{fps:10,ulang:1,cari:[20,44,12,2],v:'siaga'},
combo:{fps:18,f:[...u('tebas1b',0,3,6,8,10,12,14,16,20,28,36),...u('tebas2',0,3,12,14,16),...u('tebas3c',4,7,9,11,13,15,17,19,22,28,36,44),...u('tebas1b',14,11,8,4,0)]},
tangkis:{fps:15,f:u('tangkis4',12,14,16,18,20,20,20,20,20,20,17,14)},hindar:{fps:16,f:u('hindar2',0,24,27,30,32,34,36,36,36,36,34,30,26)},jongkok:{fps:16,f:u('jongkok',0,8,11,14,17,20,22,23)},
terkena:{fps:15,f:u('terkena',0,30,34,37,40,43,45,45,45,45,42,37,33)},jurus:{fps:14,f:[...u('jurus',0,3,6,8,12,14,17,20,24,28,32,36,40,44,48,52,56),...u('tebas1b',18,12,8,4,0)]},
lompat:{fps:15,f:u('lompat2',0,3,5,7,8,10,12,15,18,22,26,29,42,45,49,54)},menang:{fps:12,f:u('menang',0,4,17,20,23,28,34,40,46,52,58,66)},bicara:{fps:10,ulang:1,cari:[36,64,18,10],v:'bicara'},
jatuh:{fps:15,f:u('jatuh2',2,6,8,10,12,14,16,18,20,22,24,27,32,40,52)}},
l:{siaga:{fps:10,ulang:1,f:u('siaga',0,2,3,4,6,7,8,7,6,4,3,2)},
combo:{fps:16,f:[...u('jab',0,4,7,9,11,13,16,40,44),...u('jurus',2,5,7,9,11,14,18),...u('tendang2',3,5,7,9,11,13,15,18,22,26,14,11,8,5,2)]},
tangkis:{fps:15,f:u('tangkis2',0,3,5,7,9,12,16,20,20,20,10,6,3)},hindar:{fps:15,f:u('hindar2',0,6,9,12,16,20,26,32,36,36,28,20,12,6)},jongkok:{fps:16,f:u('jongkok',0,5,8,11,14,17,20,24,28)},
terkena:{fps:15,f:u('terkena',0,8,11,14,17,20,24,26,26,26,20,14,8)},jurus:{fps:14,f:u('jurus',0,2,4,6,7,8,10,12,16,20,24,28,34,40,40,10,7,4)},
lompat:{fps:15,f:u('lompat',0,4,7,10,12,14,16,19,22,26,29,32,34,36)},menang:{fps:12,f:u('menang',0,3,5,8,11,15,20,24,28,31,34,31,28,24)},bicara:{fps:10,ulang:1,cari:[36,64,18,16],v:'bicara'},
jatuh:{fps:15,f:u('jatuh',2,6,8,10,12,14,16,18,20,22,24,28,34,44)}}};
// putaran langkah [awal, panjang, geser fase]
exports.J={"k":{"S":[39,26,7,0],"SE":[14,30,6,0],"E":[29,30,4,1],"NE":[40,29,4,0],"N":[37,33,7,0],"NW":[22,32,9,0],"W":[26,28,10,0],"SW":[15,28,1,0]},"i":{"S":[37,29,0,0],"SE":[37,31,10,0],"E":[12,34,7,0],"NE":[35,33,6,0],"N":[17,30,7,0],"NW":[20,26,4,0],"W":[21,27,4,1],"SW":[36,29,10,0]},"l":{"S":[24,25,1,0],"SE":[40,30,0,0],"E":[29,33,4,0],"NE":[37,28,8,0],"N":[18,28,4,0],"NW":[25,27,4,0],"W":[37,30,9,0],"SW":[33,28,5,0]}};
// koreksi ukuran per frame (badan membesar saat melompat)
exports.B={k:{lompat2:[[0,1],[5,1],[12,.8],[32,.76],[53,.73]]},i:{lompat2:[[0,1],[5,1],[12,.78],[32,.72],[53,.69]]},l:{lompat:[[0,1],[7,1],[14,.88],[36,.83]]}};

// tambahan untuk game: lari (Rendy = r) dan tiga gerakan Lidia
exports.SK.r=.4956;exports.V.r={lari:[1,306,1150]};exports.D.r={lari:'lari'};
const putar12=(a,l)=>Array.from({length:12},(_,i)=>['lari',a+Math.round(i*l/12)]);
exports.R.r={lari:{fps:18,ulang:1,f:putar12(34,30)}};
exports.V.l.lari=[.72,310,1200];Object.assign(exports.D.l,{lari:'lari',putar:'jauh',udara:'lompat',seluncur:'jauh'});
Object.assign(exports.R.l,{lari:{fps:18,ulang:1,f:putar12(33,29)},putar:{fps:24,f:u('putar',6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38)},
udara:{fps:18,f:u('udara',16,18,20,22,24,26,28)},seluncur:{fps:18,f:u('seluncur',12,16,18,20,22,24,26,30,36)}});
exports.B.r={hantam:[[0,1],[8,.92],[22,.9],[28,1],[60,1]],upper:[[0,1],[6,1],[8,.95],[14,.9],[60,.88]]};

// sisa gerakan Rendy: serangan lari, seluncur, sapuan, pukulan atas, tendangan udara, jurus E dan R, bangun, pensil
Object.assign(exports.V.r,{jauh:[.826,180,1200],atas:[.826,300,1200],rendah:[.826,225,1200],kaki:[.826,285,1200],kecil:[.716,260,1200],depan:[1.35,336,1180]});
Object.assign(exports.D.r,{terjang:'jauh',putar:'jauh',bangun:'jauh',upper:'atas',udara:'atas',seluncur2:'rendah',sapu3:'kaki',hantam:'kecil',pensil:'depan'});
Object.assign(exports.R.r,{terjang:{fps:20,f:u('terjang',8,10,11,12,14,18,22)},seluncur:{fps:20,f:u('seluncur2',11,13,15,17,20,24,28)},
sapu:{fps:32,f:[...u('seluncur2',15,20,24),...u('sapu3',8,10,12,14,16,18,20,22,24,26,28,30,32,36)]},upper:{fps:18,f:u('upper',6,8,14,16,16,16)},udara:{fps:18,f:u('udara',18,20,22,24,26,30)},
putar:{fps:32,f:u('putar',8,10,12,16,18,20,22,24,30,32,34,10,12,16,18,20,22,24,30,32,34,36,38)},bangun:{fps:17,f:u('bangun',40,38,36,34,32,30,28,26,24,22,20,18,16,14)},
pensil:{fps:9,f:u('pensil',4,8,12,16,20,24,28,32,36,40,44,48,52,56,60,64,68,72,68,64,60,56,52,48,44,40,36,32,28,24,20,16,12,8,4,0)},
finisher:{fps:18,f:[...u('terjang',6,8,11,12,16),...u('putar',8,10,12,16,16,18,22,24),...u('upper',4,8,14,16,16,16),...u('hantam',10,12,14,16,18,20,22,24,26,28,30,32,34,38,38,38,38,38,38)]}});
