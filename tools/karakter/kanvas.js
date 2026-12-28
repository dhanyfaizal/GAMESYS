// node kanvas.js karakter sumber(d_X.png) keluaran lebar tinggi skala xKaki yKaki
const L=require('./lib.js');const [,,c,s,o,W,H,k,x,y]=process.argv,J=require('./jangkar.json');const a=L.baca(`${c}/${s}.png`),t=L.baru(+W,+H);L.tempel(t,a,(J[c+'_'+s.slice(2)]||{ax:336}).ax,1200,+x,+y,0,+k);L.tulis(t,`${c}/f_${o}.png`,c==='l'?[0,255,0]:[255,0,255]);console.log(c,o,L.kotak(t).join(' '))
