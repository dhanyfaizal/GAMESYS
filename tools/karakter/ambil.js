// node ambil.js karakter video frame keluaran lebar tinggi skala xPijak yPijak [ySumber]
const L=require('./lib.js'),K=require('./kunci.js');const [,,c,v,n,o,W,H,k,x,y,ay0]=process.argv,h=c==='l';
const s=K.frames(`${c}/${v}.mp4`,[+n],h,{lantai:h?1190:0})[n],b=L.kotak(s),fy=ay0?+ay0:b[3];let a=1e9,e=0;
for(let q=fy-70;q<=fy;q++)for(let p=0;p<s.w;p++)if(s.d[(q*s.w+p)*4+3]>120){a=Math.min(a,p);e=Math.max(e,p)}
const fx=(a+e)/2,t=L.tempel(L.baru(+W,+H),s,fx,fy,+x,+y,0,+k);L.tulis(t,`${c}/d_${o}.png`);L.tulis(t,`${c}/f_${o}.png`,h?[0,255,0]:[255,0,255]);
console.log(c,o,'sumber',b.join(' '),'kaki',fx,fy,'hasil',L.kotak(t).join(' '));
