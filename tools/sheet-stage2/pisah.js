// Memisahkan tiap sosok di dalam sheet, juga yang saling bersentuhan. LIST: gerakan -> [potongan nama file, jumlah sosok]
const S=require('./latar.js'),{W,H,N}=S;
// pisahkan sosok yang bersentuhan: kikis bertahap sampai jumlahnya n, lalu tumbuhkan lagi
function split(p,n){const dist=new Uint8Array(N);
 for(let i=0;i<N;i++)dist[i]=p[i*4+3]>=100?255:0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!dist[i])continue;let m=255;if(x)m=Math.min(m,dist[i-1]+1);if(y){m=Math.min(m,dist[i-W]+1);if(x)m=Math.min(m,dist[i-W-1]+1);if(x<W-1)m=Math.min(m,dist[i-W+1]+1)}dist[i]=Math.min(255,m)}
 for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;if(!dist[i])continue;let m=dist[i];if(x<W-1)m=Math.min(m,dist[i+1]+1);if(y<H-1){m=Math.min(m,dist[i+W]+1);if(x<W-1)m=Math.min(m,dist[i+W+1]+1);if(x)m=Math.min(m,dist[i+W-1]+1)}dist[i]=m}
 const q=new Int32Array(N);let lab,ms,t;
 for(t=1;t<=40;t++){lab=new Int32Array(N);const cs=[];
  for(let i=0;i<N;i++){if(lab[i]||dist[i]<t)continue;const c={id:cs.length+1,n:0,x0:W,y0:H,x1:0,y1:0};cs.push(c);let k=0;q[k++]=i;lab[i]=c.id;
   while(k){const j=q[--k],x=j%W,y=(j/W)|0;c.n++;if(x<c.x0)c.x0=x;if(x>c.x1)c.x1=x;if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y;
    for(const e of [j-1,j+1,j-W,j+W])if(e>=0&&e<N&&!lab[e]&&dist[e]>=t){lab[e]=c.id;q[k++]=e}}}
  const s=cs.map(c=>c.n).sort((a,b)=>b-a),med=s[Math.min(n-1,s.length-1)>>1];ms=cs.filter(c=>c.n>Math.max(med*.25,s[0]*.08));if(ms.length>=n)break}
 const ok=new Map(ms.map((m,i)=>[m.id,i+1]));
 // tumbuhkan dari bagian dalam ke luar
 const B=Array.from({length:256},()=>[]),out=new Int32Array(N);
 for(let i=0;i<N;i++)if(lab[i]){const k=ok.get(lab[i]);if(k){out[i]=k;B[dist[i]].push(i)}}
 for(let d=255;d>0;d--){const b=B[d];for(let h=0;h<b.length;h++){const j=b[h];for(const e of [j-1,j+1,j-W,j+W])if(e>=0&&e<N&&!out[e]&&dist[e]){out[e]=out[j];B[Math.min(d,dist[e])].push(e)}}}
 // serpihan terpisah -> sosok terdekat
 const F=ms.map((m,i)=>({k:i+1,n:0,bb:[W,H,0,0]}));const grow=(f,x,y)=>{const b=f.bb;if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y;f.n++};
 for(let i=0;i<N;i++)if(out[i])grow(F[out[i]-1],i%W,(i/W)|0);
 const core=F.map(f=>[...f.bb]);
 for(let i=0;i<N;i++){if(out[i]||!dist[i])continue;const px=[i];out[i]=-1;let sx=0,sy=0;for(let h=0;h<px.length;h++){const j=px[h];sx+=j%W;sy+=(j/W)|0;for(const e of [j-1,j+1,j-W,j+W])if(e>=0&&e<N&&!out[e]&&dist[e]){out[e]=-1;px.push(e)}}
  if(px.length<40)continue;const top=Math.min(...(px.length<9000?px:[0]).map(j=>(j/W)|0));const cx=sx/px.length,cy=sy/px.length;let bd=90,bf=null;core.forEach((b,k)=>{if(px.length<9000&&top>b[3]-25&&cy>b[3]-8)return;const d=Math.hypot(Math.max(b[0]-cx,0,cx-b[2]),Math.max(b[1]-cy,0,cy-b[3]));if(d<bd){bd=d;bf=F[k]}});
  if(bf)for(const j of px){out[j]=bf.k;grow(bf,j%W,(j/W)|0)}}
 const L=[...F].sort((a,b)=>a.bb[3]+a.bb[1]-b.bb[3]-b.bb[1]),rows=[];for(const m of L){const y=(m.bb[1]+m.bb[3])/2,r=rows[rows.length-1];if(r&&y-r.y<115){r.l.push(m);r.y=r.l.reduce((s,v)=>s+(v.bb[1]+v.bb[3])/2,0)/r.l.length}else rows.push({y,l:[m]})}
 rows.forEach((r,ri)=>{r.l.sort((a,b)=>a.bb[0]+a.bb[2]-b.bb[0]-b.bb[2]);r.l.forEach(f=>f.row=ri)});
 return{lab:out,frames:rows.flatMap(r=>r.l),rows:rows.map(r=>r.l.length),t}}
const LIST={imp:{diam:['8c76292b',9],kalah:['6f6e6a9c',17],terluka:['2b189d0d',8],jalan:['73be6fd2',9],serang:['ef635cef',15]},
brute:{terluka:['2f252d54',9],serang:['f513fecd',15],diam:['458185ae',9],kalah:['afe39a5d',16],jalan:['6341e69d',10]},
ogre:{diam:['a0e6c32f',9],kalah:['e44b4abd',16],serang:['4f12dc4e',15],terluka:['f4a0252f',9],jalan:['ccc3d907',9]},
kelelawar:{terluka:['6934aa3e',9],terbang:['68d42ff8',16],kalah:['bf8cd5dd',9],serang:['9056a4a4',16]},
golem:{merapal:['ed69276f',11],berubah:['2391e9c5',15],tebas:['741af08c',15],diam:['4529449c',9],jalan:['c44edb63',9],hantam:['10ab9f36',15]},
titan:{tebas:['2e3a2912',15],diam:['3cda1392',13],kalah:['270a7fa3',16],sinar:['001c350e',12],merapal:['9a0bf125',9],hantam:['dda21d76',15],jalan:['787c1d25',13]}};
module.exports={split,LIST};
