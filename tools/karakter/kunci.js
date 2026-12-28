// frames(video,[n],hijau) -> {w,h,d(rgba)} per frame, latar pink/hijau dihapus
const {execFileSync:X}=require('child_process'),L=require('./lib.js');
exports.frames=(v,list,hijau,opt={})=>{const [W,H]=X('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',v]).toString().trim().split(',').map(Number);const s=[...new Set(list)].sort((a,b)=>a-b),raw=X('ffmpeg',['-v','error','-i',v,'-vf','select='+s.map(n=>`eq(n\\,${n})`).join('+'),'-fps_mode','vfr','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:4e9,stdio:['ignore','pipe','ignore']}),out={};if(raw.length<s.length*W*H*3)throw new Error(v+' frame kurang: '+s.join(','));const YB=opt.lantai||H;
s.forEach((n,q)=>{const b=raw.subarray(q*W*H*3,(q+1)*W*H*3);const E=hijau?i=>b[i+1]-Math.max(b[i],b[i+2]):i=>Math.min(b[i],b[i+2])-b[i+1];
// warna latar: median tepi (kuat walau tubuh menyentuh tepi)
const ch=[[],[],[]],pe=[];for(let y=5;y<H;y+=9)for(const x of [6,14,W-14,W-6]){const i=(y*W+x)*3;pe.push(E(i));for(let k=0;k<3;k++)ch[k].push(b[i+k])}const med=a=>a.sort((x,y)=>x-y)[a.length>>1];const P=med(pe),bg=ch.map(med),o=L.baru(W,H),d=o.d;
for(let i=0;i<W*H;i++){const j=i*3,p=[b[j],b[j+1],b[j+2]],e0=E(j);let a=1-e0/P;const m=hijau?p[1]:Math.max(p[0],p[2]);if(i>W*YB&&m>25)a=Math.min(a,1.15-e0/m/.95);a=Math.max(0,Math.min(1,(a-.3)/.5));if(!a)continue;if(a<1)for(let k=0;k<3;k++)p[k]=Math.max(0,Math.min(255,(p[k]-(1-a)*bg[k])/a));
if(hijau){const e=p[1]-Math.max(p[0],p[2]);if(e>3)p[1]-=e-3}else{const e=Math.min(p[0],p[2])-p[1];if(e>6){p[0]-=e-6;p[2]-=e-6}}for(let k=0;k<3;k++)d[i*4+k]=p[k];d[i*4+3]=a*255}
out[n]=opt.semua?o:L.terbesar(o,opt.min||0)});return out};
