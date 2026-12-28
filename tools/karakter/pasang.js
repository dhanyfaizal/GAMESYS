const L=require('./lib.js'),fs=require('fs');const B=(c,a)=>L.baca(`${c}/asal_${a}.png`);
const cermin=o=>{const r=L.baru(o.w,o.h);for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++)o.d.copy(r.d,(y*o.w+x)*4,(y*o.w+o.w-1-x)*4,(y*o.w+o.w-x)*4);return r};
const WARNA={k:[255,0,255],i:[255,0,255],l:[0,255,0]},SK={k:1.1,i:.9,l:1.3},J={};
// bersihkan sisa putih Lidia di celah tangan dan kaki
{const isi=(a,P)=>{const o=B('l',a),{w,h,d}=o,V=new Uint8Array(w*h);for(const [x,y] of P){const st=[y*w+x];while(st.length){const i=st.pop();if(V[i]||d[i*4+3]<10||Math.min(d[i*4],d[i*4+1],d[i*4+2])<172)continue;V[i]=1;st.push(i-1,i+1,i-w,i+w)}}let n=0;for(let i=0;i<w*h;i++)if(V[i]){d[i*4+3]=0;n++}
for(let i=w;i<w*(h-1);i++)if(!V[i]&&d[i*4+3]===255&&(V[i-1]||V[i+1]||V[i-w]||V[i+w])){const l=Math.min(d[i*4],d[i*4+1],d[i*4+2]),q=Math.max(0,Math.min(1,(250-l)/215));d[i*4+3]=q*255;if(q)for(let z=0;z<3;z++)d[i*4+z]=Math.max(0,(d[i*4+z]-(1-q)*250)/q)}console.log('isi',a,n);L.tulis(o,`l/bersih_${a}.png`)};
isi('S',[[258,458],[36,480],[275,485],[158,600]]);isi('N',[[51,455],[56,439],[56,425],[53,445],[54,432],[247,460],[246,466],[149,600],[149,700]]);for(const a of ['E','W'])L.tulis(B('l',a),`l/bersih_${a}.png`)}
// pedang kesatria: gagang yang tertutup tangan disambung dari gagang di atasnya
const ks=(()=>{const o=B('k','S'),r=L.baru(o.w,o.h),g=L.poli([[42,230],[95,230],[97,362],[58,362]],.7),b=L.poli([[8,440],[48,430],[70,436],[100,436],[118,428],[158,436],[158,500],[132,500],[150,815],[122,905],[102,905],[62,815],[44,498],[8,498]],.7);
L.tempel(r,o,0,0,5,75,0,1,1,1,L.poli([[60,300],[90,300],[94,362],[60,362]],.7));L.tempel(r,o,0,0,3,40,0,1,1,1,L.poli([[60,300],[88,300],[92,362],[60,362]],.7));L.tempel(r,o,0,0,0,0,0,1,1,1,g);L.tempel(r,o,0,0,0,0,0,1,1,1,b);return r})();L.tulis(ks,'k/pedang.png');
const pd=L.baca('i/pedang_datar.png'),pt=L.baca('i/pedang_tipis.png'),pdM=cermin(pd),ptM=cermin(pt);
function buat(c,a,f){const k=SK[c],t=L.baru(672,1280),o=c==='l'?L.baca(`l/bersih_${a}.png`):B(c,a),b=L.kotak(o);const m=f&&f.m?f.m:[b[0],b[2]];const ox=336-(m[0]+m[1])/2*k,oy=1200-b[3]*k;const P=(x,y)=>[ox+x*k,oy+y*k];const badan=mk=>L.tempel(t,o,0,0,ox,oy,0,k,k,1,mk);
const ped=()=>{const [x,y]=P(...f.di);L.tempel(t,f.s,...f.g,x,y,f.r,(f.sk||1)*k,(f.sk||1)*k*(f.py||1),f.gy||1)};
if(f&&f.s){if(f.belakang){ped();badan()}else{badan();ped();badan(L.poli(f.tangan))}}else badan();L.tulis(t,`${c}/d_${a}.png`);L.tulis(t,`${c}/f_${a}.png`,WARNA[c]);const z=L.kotak(t);J[c+'_'+a]={ax:Math.round(ox+(b[0]+b[2])/2*k)};console.log(c,a,z.join(' '))}
for(const a of 'SEWN')buat('l',a);
buat('k','S');
buat('k','E',{s:ks,g:[77,395],di:[143,545],r:-51,m:[14,560],tangan:[[10,345],[95,345],[185,430],[192,520],[178,585],[95,585],[70,520],[10,430]]});
buat('k','W',{s:ks,g:[77,395],di:[150,545],r:59,m:[-275,262],belakang:1});
buat('k','N',{s:ks,g:[77,395],di:[432,560],r:-4,gy:.62,belakang:1});
buat('i','E',{s:pd,g:[218,750],di:[196,692],r:122,sk:.66,m:[4,610],tangan:[[40,380],[190,380],[215,560],[270,640],[268,690],[235,735],[150,725],[100,640],[40,520]]});
buat('i','W',{s:pdM,g:[pd.w-218,750],di:[190,692],r:-122,sk:.66,m:[-247,353],belakang:1});
buat('i','S',{s:ptM,g:[pt.w-125,750],di:[106,690],r:187,sk:.66,gy:.55,tangan:[[8,560],[130,560],[165,650],[160,700],[140,740],[8,740]]});
buat('i','N',{s:pt,g:[125,750],di:[516,690],r:173,sk:.66,gy:.55,belakang:1});
fs.writeFileSync('jangkar.json',JSON.stringify(J));
