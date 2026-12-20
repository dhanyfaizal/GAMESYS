// Langkah 1: node tools/sheet-stage2/cocok.js <imp|brute|ogre|kelelawar|golem|titan>
// Memotong semua sosok ke folder sementara, lalu mengukur besarnya lewat pencocokan kepala dan pinggul dengan gambar 2K asli
const S=require('./latar.js'),{split,LIST}=require('./pisah.js'),fs=require('fs');const{W,H,N,ff}=S;
// kepala & pinggul di gambar 2K asli (koordinat pada lembar ref ukuran 1000 -> x2.752)
const REF={imp:{f:'Draw_ash',head:[500,140,640,265],hip:[430,325,560,440],feet:540,top:30},brute:{f:'holding_iron',head:[480,110,565,220],hip:[445,315,580,410],feet:512},ogre:{f:'holding_war',head:[500,150,590,250],hip:[490,320,565,400],feet:505},kelelawar:{f:'Draw_fly',head:[515,215,655,350],hip:[515,215,655,350],feet:482},golem:{f:'Draw_boss',head:[460,60,625,205],hip:[410,320,570,400],feet:542},titan:{f:'Ember',head:[495,60,660,290],hip:[410,320,560,400],feet:542}};
const K=0.25;
function small(src,w,h,s){const W2=Math.max(1,Math.round(w*s)),H2=Math.max(1,Math.round(h*s)),o=new Float32Array(W2*H2*4);
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const x0=x/s,x1=Math.min(w,(x+1)/s),y0=y/s,y1=Math.min(h,(y+1)/s);let r=0,g=0,b=0,a=0,c=0;const st=Math.max(1,Math.floor((x1-x0)/3));for(let v=y0|0;v<y1;v+=st)for(let u=x0|0;u<x1;u+=st){const i=(v*w+u)*4,A=src[i+3]/255;r+=src[i]*A;g+=src[i+1]*A;b+=src[i+2]*A;a+=A;c++}const k=(y*W2+x)*4;if(c){o[k]=r/c;o[k+1]=g/c;o[k+2]=b/c;o[k+3]=a/c*255}}return{d:o,w:W2,h:H2}}
function crop(p,x0,y0,w,h,keep){const o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x+x0,Y=y+y0;if(X<0||Y<0||X>=W||Y>=H)continue;const i=Y*W+X;if(keep&&!keep(i))continue;const k=(y*w+x)*4;o[k]=p[i*4];o[k+1]=p[i*4+1];o[k+2]=p[i*4+2];o[k+3]=p[i*4+3]}return o}
function match(t,m,step){let best=[-1];const T=t.d,n=t.w*t.h*4;let mt=0;for(let i=0;i<n;i++)mt+=T[i];mt/=n;let vt=0;for(let i=0;i<n;i++)vt+=(T[i]-mt)**2;
 const y0=Math.max(0,m.y0|0),y1=Math.min(m.h-t.h,m.y1??1e9),x0=Math.max(0,m.x0|0),x1=Math.min(m.w-t.w,m.x1??1e9);
 for(let y=y0;y<=y1;y+=step)for(let x=x0;x<=x1;x+=step){let s=0,ss=0,c=0;for(let v=0;v<t.h;v+=step)for(let u=0;u<t.w;u+=step)for(let q=0;q<4;q++){const a=T[(v*t.w+u)*4+q]-mt,b=m.d[((v+y)*m.w+u+x)*4+q];s+=b;ss+=b*b;c++;m.acc=0}
  const mb=s/c,vb=ss-c*mb*mb;if(vb<1)continue;let cr=0,va=0;for(let v=0;v<t.h;v+=step)for(let u=0;u<t.w;u+=step)for(let q=0;q<4;q++){const a=T[(v*t.w+u)*4+q]-mt;cr+=a*(m.d[((v+y)*m.w+u+x)*4+q]-mb);va+=a*a}const r=cr/Math.sqrt(va*vb);if(r>best[0])best=[r,x,y]}
 return best}
const TMP=require('os').tmpdir().replace(/\\/g,'/')+'/stikom-sheet/';
const PAD=8,m=process.argv[2],R=REF[m],out={};
const rp=S.load('s2_'+m,R.f),q=2.752;
const tmpl=(box)=>{const[x0,y0,x1,y1]=box.map(v=>Math.round(v*q));return{c:crop(rp,x0,y0,x1-x0,y1-y0),w:x1-x0,h:y1-y0}};
const TH=tmpl(R.head),TP=tmpl(R.hip);
// sosok acuan: kotak penuh
const refH=(()=>{let a=H,b=0;for(let i=0;i<N;i++)if(rp[i*4+3]>100){const y=(i/W)|0;if(y<a)a=y;if(y>b)b=y}return b-a})();
fs.mkdirSync(TMP+m,{recursive:true});
for(const a in LIST[m]){const[tag,n]=LIST[m][a],p=S.load('s2_'+m,tag);if(m==='ogre'&&a==='jalan'){const z=(x,y)=>{p[(y*W+x)*4+3]=0};for(const tx of[601,1526,2431])for(let x=tx-230;x<tx+60;x++){const dx=x-tx,lim=dx<-32?22:dx<=0?-dx*22/32:dx<6?4:48;for(let y=905;y<997+lim;y++)z(x,y)}for(let x=2390;x<2440;x++)for(let y=541;y<575;y++)z(x,y)}const s=split(p,n);if(s.frames.length!==n)throw m+a+s.frames.length;
 out[a]=s.frames.map((f,i)=>{const b=f.bb,w=b[2]-b[0]+1+2*PAD,h=b[3]-b[1]+1+2*PAD;
  const near=i=>{if(s.lab[i]===f.k)return true;if(s.lab[i]>0)return false;for(const e of[i-1,i+1,i-W,i+W,i-2,i+2,i-2*W,i+2*W])if(s.lab[e]===f.k)return true;return false};
  const c=crop(p,b[0]-PAD,b[1]-PAD,w,h,near),sm=small(c,w,h,K);fs.writeFileSync(`${TMP}${m}/${a}_${i}.raw`,c);
  const find=(T,full)=>{let B=[-1];for(let z=.27;z<.72;z*=1.04){const t=small(T.c,T.w,T.h,K*z*(refH?1:1)*.42/.42);const M={...sm};const r=match(t,M,2);if(r[0]>B[0])B=[...r,z,t.w,t.h]}
   const z0=B[3];let C=[-1];if(!z0)return C;for(let z=z0*.95;z<z0*1.05;z*=1.01){const t=small(T.c,T.w,T.h,K*z);const M={...sm,x0:B[1]-3,x1:B[1]+3,y0:B[2]-3,y1:B[2]+3};const r=match(t,M,1);if(r[0]>C[0])C=[...r,z,t.w,t.h]}
   return[+C[0].toFixed(3),+C[3].toFixed(3),Math.round((C[1]+C[4]/2)/K),Math.round((C[2]+C[5]/2)/K)]};
  return{w,h,row:f.row,edge:[b[0]<2,b[1]<2,b[2]>W-3,b[3]>H-3].map(Number).join(''),head:find(TH),hip:find(TP)}});
 console.log(m,a,out[a].map((f,i)=>`${i}:${f.head[0]}@${f.head[1]}`).join(' '))}
fs.writeFileSync(`${TMP}${m}.json`,JSON.stringify({refH,frames:out}))
