// Mengecilkan lembar karakter_baru/*/gerakan ke ukuran game: assets/game/*.webp + tabel N_MOVES di index.html
// node tools/karakter/pasang-game.js [nama...]   (dari folder utama; tanpa nama = semua)
const {execFileSync:X}=require('child_process'),fs=require('fs'),L=require('./lib.js');
const S=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
// [folder, gerakan, langkah atau null = semua, {k: skala, u: ukuran layar per piksel sumber, dasar: telapak selalu di lantai, sel: nomor sel}]
const O={k:.5625,u:.00176},K={k:.4255,u:.00151},I={k:.5,u:.00139};
const R='jaket_hijau',D='lidia',B='ksatria_batu',V='iblis_lava';
const RESEP={
f_idle:[R,'siaga',null,O],f_run:[R,'lari',null,O],f_jump:[R,'lompat',S(3,14),{...O,dasar:1}],f_punch:[R,'combo',S(0,34),{...O,sel:1}],f_palm:[R,'jurus',S(3,19),O],
f_block:[R,'tangkis',S(0,8),O],f_hurt:[R,'terkena',null,O],f_defeat:[R,'jatuh',null,O],f_win:[R,'menang',null,O],
l_idle:[D,'siaga',null,O],l_walk:[D,'jalan_E',null,O],l_run:[D,'lari',null,O],l_jump:[D,'lompat',S(3,13),{...O,dasar:1}],l_combo:[D,'combo',null,O],l_palm:[D,'jurus',null,O],
l_spin:[D,'putar',null,O],l_air:[D,'udara',null,O],l_slide:[D,'seluncur',null,O],l_block:[D,'tangkis',S(0,7),O],l_hurt:[D,'terkena',null,O],l_defeat:[D,'jatuh',null,O],l_win:[D,'menang',null,O],l_wait:[D,'bicara',null,O],
b1_walk:[B,'jalan_E',null,K],b1_idle:[B,'siaga',null,K],b1_slash:[B,'combo',S(0,10),K],b1_spin:[B,'combo',S(11,30),K],b1_slam:[B,'jurus',S(3,21),K],b1_fall:[B,'jatuh',null,K],
m2_titan_diam:[V,'siaga',null,I],m2_titan_jalan:[V,'jalan_E',null,I],m2_titan_tebas:[V,'combo',S(0,10),I],m2_titan_hantam:[V,'combo',[12,13,14,15,17,19,20,21,22,23,24],I],m2_titan_merapal:[V,'jurus',S(0,16),I],m2_titan_kalah:[V,'jatuh',null,I]};
const pilih=process.argv.slice(2),hasil={};
for(const n of pilih.length?pilih:Object.keys(RESEP)){const [d,g,langkah,o]=RESEP[n],P=`karakter_baru/${d}/gerakan`,D=JSON.parse(fs.readFileSync(P+'/data.json'))[g],p=L.baca(`${P}/${g}.png`),kol=D.kolom||Math.round(p.w/D.w);
const semua=(langkah||S(0,D.n-1)).map(i=>o.sel||!D.gambar?i:D.gambar[i]),sel=[...new Set(semua)];
const F=sel.map(z=>{const c=L.potong(p,z%kol*D.w,(z/kol|0)*D.h,(z%kol+1)*D.w,((z/kol|0)+1)*D.h),b=L.kotak(c,20);return{c,b,ay:o.dasar?b[3]+1:D.ay}});
const l=Math.min(...F.map(q=>q.b[0]))-3,r=Math.max(...F.map(q=>q.b[2]))+4,t=Math.min(...F.map(q=>q.b[1]-q.ay))-3,e=Math.max(...F.map(q=>q.b[3]-q.ay))+4;
const w=Math.ceil((r-l)*o.k),h=Math.ceil((e-t)*o.k),C=Math.min(F.length,Math.max(1,Math.floor(4096/w))),J=Math.ceil(F.length/C),W=C*w,out=Buffer.alloc(W*J*h*4),s=1/o.k;
F.forEach(({c,ay},q)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X0=x*s+l,Y0=y*s+t+ay,X1=X0+s,Y1=Y0+s;let A=0,T=0;const q3=[0,0,0];for(let v=Math.floor(Y0);v<Y1;v++)for(let u=Math.floor(X0);u<X1;u++){const m=(Math.min(X1,u+1)-Math.max(X0,u))*(Math.min(Y1,v+1)-Math.max(Y0,v));T+=m;if(u<0||v<0||u>=c.w||v>=c.h)continue;const i=(v*c.w+u)*4,a=c.d[i+3]*m;A+=a;for(let k=0;k<3;k++)q3[k]+=c.d[i+k]*a}
if(A<1)continue;const i=(((q/C|0)*h+y)*W+q%C*w+x)*4;for(let k=0;k<3;k++)out[i+k]=q3[k]/A;out[i+3]=A/T}});
X('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${J*h}`,'-i','-','-frames:v','1','-c:v','libwebp','-quality','86','-compression_level','6',`assets/game/${n}.webp`],{input:out});
hasil[n]=[F.length,C,w,h,+((l-D.ax)*o.u).toFixed(4),+(t*o.u).toFixed(4),+(o.u*s).toFixed(6)];
console.log(n,JSON.stringify(hasil[n]),(fs.statSync(`assets/game/${n}.webp`).size/1e3|0)+' KB',semua.length===F.length?'':'urutan '+semua.map(z=>sel.indexOf(z)).join(','))}
if(process.env.TABEL)fs.writeFileSync(process.env.TABEL,JSON.stringify(hasil));
