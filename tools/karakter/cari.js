// node cari.js klip min max dari [sampai] : 4 putaran terbaik (panjang berbeda)
const {execFileSync:X}=require('child_process');const [,,v,a,b,dari,sampai]=process.argv,w=84,h=160;const r=X('ffmpeg',['-v','error','-i',v+'.mp4','-vf',`scale=${w}:${h}:flags=area`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9,stdio:['ignore','pipe','ignore']}),S=w*h*3,n=Math.min(+(sampai||1e9),r.length/S|0);
const s=(i,j)=>{let t=0;for(let k=0;k<S;k++){const q=r[i*S+k]-r[j*S+k];t+=q*q}return Math.sqrt(t/S)};const B={};const M={};const f=(i,j)=>M[i*999+j]??=s(i,j);
for(let l=+a;l<=+b;l++)for(let i=+dari;i+l+1<n;i++){const q=f(i,i+l)+f(i+1,i+l+1);if(!B[l]||q<B[l][0])B[l]=[q,i,l]}
const o=Object.values(B).sort((x,y)=>x[0]-y[0]),p=[];for(const x of o){if(p.every(y=>Math.abs(y[2]-x[2])>3))p.push(x);if(p.length>3)break}console.log(v,p.map(x=>`${x[1]}+${x[2]}=${x[0].toFixed(1)}`).join('  '));
