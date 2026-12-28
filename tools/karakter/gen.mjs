// node gen.mjs nama gambar.png detik "prompt"
import fs from 'fs';import {execFileSync as X} from 'child_process';
const [,,name,img,sec,move]=process.argv,k=fs.readFileSync('D:/Google Antigravity/ProjectGame/tools/vivix/.env','utf8').match(/=\s*"?([^"\s]+)/)[1],B='https://api.vivix.ai';
const call=async(p,o={})=>{const j=await(await fetch(B+p,{...o,headers:{Authorization:'Bearer '+k,...o.headers}})).json();if(j.code)throw new Error(p+' '+JSON.stringify(j).replaceAll(k,'***'));return j.data};
const f=new FormData();f.append('file',new Blob([fs.readFileSync(img)],{type:'image/png'}),'a.png');const url=(await call('/v1/files/images',{method:'POST',body:f})).url;
const prompt=move;
const r=await call('/v1/videos/generations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'vivix-a1',first_frame_image:url,resolution:'720p',segments:[{mode:'a2v',duration_ms:sec*1000,prompt}]})});
if(r.error_code||!r.video_id)throw new Error(JSON.stringify(r));fs.writeFileSync(name+'.json',JSON.stringify({id:r.video_id,prompt}));
for(let i=0;i<30;i++){await new Promise(s=>setTimeout(s,3000));const it=(await call('/v1/videos/generations/'+r.video_id)).items?.[0];if(!it)continue;if(/failed|timeout/.test(it.status)){console.log(name,it.status,it.watch_error);break}
if(it.status==='succeeded'&&it.playback_url){X('ffmpeg',['-v','error','-y','-protocol_whitelist','http,https,tls,tcp,crypto','-i',it.playback_url,'-an','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',name+'.mp4']);X('ffmpeg',['-v','error','-y','-i',name+'.mp4','-vf',"select=not(mod(n\\,3)),scale=200:-1,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{n}':x=5:y=5:fontsize=20:fontcolor=white,tile=9x3",'-fps_mode','vfr','-frames:v','1',name+'.jpg']);console.log(name,'selesai');break}}
