// Membaca sheet 2752x1536 berlatar hijau dan menjadikan latarnya tembus pandang
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'..','..','karakter_baru','upgrade').replace(/\\/g,'/')+'/';
const ff=(a,input)=>{const r=spawnSync('ffmpeg',['-v','error','-y',...a],{input,maxBuffer:2**31-1});if(r.status!==0)throw new Error(String(r.stderr||r.error));return r.stdout};
const W=2752,H=1536,N=W*H;
function load(dir,tag){const f=fs.readdirSync(SRC+dir).find(n=>n.includes(tag));if(!f)throw dir+tag;
 const p=ff(['-i',SRC+dir+'/'+f,'-f','rawvideo','-pix_fmt','rgba','-']);
 // warna latar = median piksel hijau di tepi
 const s=[[],[],[]];for(let i=0;i<N;i+=997){const o=i*4;if(p[o+1]-Math.max(p[o],p[o+2])>150)for(let c=0;c<3;c++)s[c].push(p[o+c])}
 const bg=s.map(a=>a.sort((x,y)=>x-y)[a.length>>1]),D=bg[1]-Math.max(bg[0],bg[2]);
 for(let i=0;i<N;i++){const o=i*4,r=p[o],g=p[o+1],b=p[o+2],d=g-Math.max(r,b);let a=1-Math.max(0,Math.min(1,(d-12)/(D*0.8-12)));
  if(a<0.04){p[o]=p[o+1]=p[o+2]=p[o+3]=0;continue}
  if(a<1){for(let c=0;c<3;c++)p[o+c]=Math.max(0,Math.min(255,(p[o+c]-(1-a)*bg[c])/a))}
  const m=Math.max(p[o],p[o+2]);if(p[o+1]>m)p[o+1]=m;p[o+3]=Math.round(a*255)}
 return p}
module.exports={load,ff,W,H,N,SRC};
