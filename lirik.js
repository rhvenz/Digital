/* Lirik Coding: render video di browser (Web Audio, Canvas, Three.js, MediaRecorder). */
(function(){
var THEMES={neon_disco:{bg:'#05060c',ed:'#090b14',bar:'#007acc',kw:'#b967ff',fn:'#38b6ff',pr:'#00f0ff',str:'#ffd166',id:'#ff5e5b',com:'#7c92c6',pu:'#e0eaff',bloom:.5,cyc:['#ff2a85','#00f0ff','#b967ff','#00f5a0']},
vscode_clean:{bg:'#0a0c12',ed:'#161820',bar:'#007acc',kw:'#c586c0',fn:'#dcdcaa',pr:'#4fc1ff',str:'#ce9178',id:'#9cdcfe',com:'#6a9955',pu:'#d4d4d4',bloom:.24,cyc:['#0098ff','#4ec9b0']},
cyber_violet:{bg:'#06040e',ed:'#0c081a',bar:'#7c3aed',kw:'#a78bfa',fn:'#38bdf8',pr:'#22d3ee',str:'#fde047',id:'#f472b6',com:'#9484ba',pu:'#ece8ff',bloom:.46,cyc:['#c084fc','#22d3ee','#f472b6','#fde047']}};
var KW=/^(const|let|var|function|return|if|else|await|async|export|default|import|from|new|throw)$/;
function parse(raw,dur){
 var rows=raw.split('\n').map(function(r){return r.trim()}).filter(Boolean);
 if(!rows.length)rows=['console.log("Hello, World!");','return beat.sync(true);'];
 var usable=Math.max(2,dur-1.8),step=usable/rows.length;
 return rows.map(function(row,i){
  var t0=i*step+.3,t1=Math.min(usable,(i+1)*step+.15),text=row,m=/^([\d.]+)\s*-\s*([\d.]+)\s*\|(.*)$/.exec(row);
  if(m){t0=+m[1];t1=+m[2];text=m[3].trim()}
  if(!/[;(){}]|\/\//.test(text))text='lyric.emit("'+text.replace(/"/g,'\\"')+'");';
  return{t0:t0,t1:Math.max(t0+.3,t1),text:text}})}
function beats(data,sr){
 var hop=Math.round(sr*.02),e=[],i,j;
 for(i=0;i+hop*2<=data.length;i+=hop){var s=0;for(j=i;j<i+hop*2;j++)s+=data[j]*data[j];e.push(Math.sqrt(s/(hop*2)))}
 var max=e.reduce(function(a,b){return Math.max(a,b)},1e-9),d=e.map(function(v,k){return Math.max(0,v-(e[k-1]===undefined?v:e[k-1]))/max}),
 md=d.reduce(function(a,b){return Math.max(a,b)},1e-9),sc=e.map(function(v,k){return .55*v/max+.45*d[k]/md}),out=[],last=-99;
 for(i=1;i<sc.length-1;i++)if(sc[i]>.3&&sc[i]>=sc[i-1]&&sc[i]>sc[i+1]&&(i-last)*.02>=.32){out.push([i*.02,Math.min(1,sc[i])]);last=i}
 return out}
if(typeof document==='undefined'){module.exports={parse:parse,beats:beats};return}

var $=function(i){return document.getElementById(i)},form=$('lc-form');if(!form)return;
function say(t,c){$('lc-msg').textContent=t;$('lc-msg').className='tl-m'+(c?' '+c:'')}
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
var url=null;
$('lc-theme').onchange=function(){var on=this.value!=='vscode_clean';['lc-jj','lc-disco','lc-chrom'].forEach(function(i){$(i).checked=on})};

function color(tok,prev,next,T){return tok.indexOf('//')===0?T.com:/^["']/.test(tok)?T.str:KW.test(tok)?T.kw:/^[A-Za-z_]/.test(tok)?(next==='('?T.fn:prev==='.'?T.pr:T.id):T.pu}
function drawPlate(x,t,lines,T,title,dur){
 var i,active=0,cur={x:150,y:170};
 for(i=0;i<lines.length;i++)if(t>=lines[i].t0)active=i;
 var scroll=Math.max(0,(active-10)*62);
 x.fillStyle=T.ed;x.fillRect(0,0,1200,1400);
 x.textBaseline='top';x.font='bold 24px monospace';x.fillStyle=T.pu;x.fillText('TS  '+title,110,40);
 x.fillStyle=T.bar;x.fillRect(100,76,250,4);x.fillRect(0,1350,1200,50);x.fillStyle='#fff';x.fillText('main*   TypeScript   UTF-8',30,1363);
 x.save();x.beginPath();x.rect(0,100,1200,1020);x.clip();
 lines.forEach(function(l,n){
  if(t<l.t0)return;
  var y=170+n*62-scroll,shown=Math.ceil(Math.min(1,(t-l.t0)/(l.t1-l.t0))*l.text.length),px=150,pos=0,
  toks=l.text.match(/\/\/.*|"(\\.|[^"\\])*"?|'(\\.|[^'\\])*'?|[A-Za-z_]\w*|./g)||[];
  if(n===active){x.fillStyle='rgba(80,95,160,.25)';x.fillRect(0,y-10,1200,56)}
  x.font='bold 34px monospace';
  var size=Math.max(16,Math.min(34,34*1000/x.measureText(l.text).width));x.font='bold '+size+'px monospace';
  x.fillStyle='#546084';x.fillText(String(n+4),70,y);
  toks.forEach(function(tk,k){
   if(pos>=shown)return;
   var vis=tk.slice(0,shown-pos),w=x.measureText(vis).width,c=color(tk,toks[k-1],toks[k+1],T);
   if(n===active&&pos+tk.length>=shown&&shown<l.text.length&&tk.length>1){x.globalAlpha=.3;x.fillStyle=c;x.fillRect(px-6,y-6,w+12,48);x.globalAlpha=1}
   x.fillStyle=c;x.fillText(vis,px,y);px+=w;pos+=tk.length});
  if(n===active){cur={x:px,y:y};x.fillStyle=Math.sin(t*14)>-.5?'#fff':T.pr;x.fillRect(px+2,y-4,5,44)}});
 x.restore();
 if(t>dur-2.4){x.font='bold 26px monospace';x.fillStyle=T.pu;x.fillText('$ tsc '+title+' && node dist.js',130,1170);x.fillStyle=T.pr;x.fillText('✓ Compiled cleanly [0 errors]',130,1220)}
 return{line:active,cur:cur}}

function makeScene(plate,T){
 var r=new THREE.WebGLRenderer({antialias:true});r.setSize(720,1280,false);r.setClearColor(T.bg);
 var tex=new THREE.CanvasTexture(plate);tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
 var u={map:{value:tex},chrom:{value:0},dof:{value:0},bloom:{value:T.bloom}};
 var mesh=new THREE.Mesh(new THREE.PlaneGeometry(1200,1400),new THREE.ShaderMaterial({uniforms:u,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D map;uniform float chrom,dof,bloom;varying vec2 v;'+
  'vec3 at(vec2 p){vec2 o=vec2(chrom/1200.,0.);return vec3(texture2D(map,p-o).r,texture2D(map,p).g,texture2D(map,p+o).b);}'+
  'void main(){float b=dof*smoothstep(.16,.5,abs(gl_FragCoord.y/1280.-.5));vec3 c=at(v),g=vec3(0.);'+
  'for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))/1200.;c+=at(v+d*b*9.);g+=max(texture2D(map,v+d*9.).rgb-.25,0.);}'+
  'gl_FragColor=vec4((b>0.?c/9.:at(v))+g/8.*bloom,1.);}'}));
 var group=new THREE.Group(),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,720/1280,10,8000);
 group.add(mesh);scene.add(group);cam.position.z=640/Math.tan(Math.PI/9);
 return{r:r,tex:tex,u:u,mesh:mesh,group:group,draw:function(){tex.needsUpdate=true;r.render(scene,cam)},free:function(){tex.dispose();mesh.geometry.dispose();mesh.material.dispose();r.dispose();r.forceContextLoss()}}}

form.addEventListener('submit',async function(ev){
 ev.preventDefault();
 var f=$('lc-audio').files[0],btn=$('lc-go'),bar=$('lc-bar'),AC=window.AudioContext||window.webkitAudioContext;
 if(!f)return say('Pilih file audio dulu.','err');
 if(f.size>30*1048576)return say('Audio maksimal 30 MB.','err');
 if(!window.THREE)return say('Mesin 3D belum termuat. Cek koneksi lalu muat ulang halaman.','err');
 if(!window.MediaRecorder||!mk(1,1).captureStream)return say('Browser ini belum bisa merekam video. Pakai Chrome atau Safari terbaru.','err');
 var ac=new AC(),scene,rec,stream,hidden=function(){if(document.hidden&&rec&&rec.state==='recording'){rec.failed=true;rec.stop()}};
 ac.resume();btn.disabled=true;$('lc-res').hidden=true;bar.hidden=false;bar.style.setProperty('--w','2%');say('Membaca audio…');
 try{
  var audio=await ac.decodeAudioData(await f.arrayBuffer()).catch(function(){throw new Error('Audio tidak bisa dibaca. Coba MP3 atau WAV.')}),dur=audio.duration;
  var off=new OfflineAudioContext(1,Math.ceil(dur*8000),8000),s=off.createBufferSource(),lp=off.createBiquadFilter();
  s.buffer=audio;lp.type='lowpass';lp.frequency.value=160;s.connect(lp);lp.connect(off.destination);s.start();
  var B=beats((await off.startRendering()).getChannelData(0),8000);
  var T=THEMES[$('lc-theme').value],title=$('lc-title').value.trim()||'lyric.ts',lines=parse($('lc-lyrics').value,dur);
  var jj=$('lc-jj').checked,disco=$('lc-disco').checked,chrom=$('lc-chrom').checked,dof=$('lc-dof').checked,fps=+$('lc-fps').value;
  var plate=mk(1200,1400),px=plate.getContext('2d'),out=mk(720,1280),o=out.getContext('2d');scene=makeScene(plate,T);
  stream=out.captureStream(fps);var dest=ac.createMediaStreamDestination(),src=ac.createBufferSource();
  src.buffer=audio;src.connect(dest);stream.addTrack(dest.stream.getAudioTracks()[0]);
  var type=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(function(m){return MediaRecorder.isTypeSupported(m)});
  rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:6e6});var parts=[];
  rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
  var done=new Promise(function(ok,no){rec.onstop=ok;rec.onerror=function(){no(new Error('Perekaman gagal.'))}});
  var cam={x:250,y:200,z:1.25,ry:.25,rz:-.08},start=ac.currentTime+.1,bi=-1;
  function frame(){
   if(rec.state!=='recording')return;
   var t=Math.max(0,ac.currentTime-start);if(t>=dur){rec.stop();return}
   while(B[bi+1]&&B[bi+1][0]<=t)bi++;
   var env=bi<0?0:B[bi][1]*Math.exp(-(t-B[bi][0])/.13),info=drawPlate(px,t,lines,T,title,dur);
   var pull=Math.min(1,Math.max(0,(t-(dur-2))/1.5)),side=info.line%2?-1:1,m=1-pull,k=.11;
   var to={x:Math.max(330,info.cur.x-90)*m+600*pull,y:(info.cur.y+30)*m+700*pull,z:1.25*m+.56*pull,ry:side*.26*m,rz:side*-.08*m};
   for(var p in cam)cam[p]+=(to[p]-cam[p])*k;
   var z=cam.z+(jj?.12*env*m:0);
   scene.group.scale.set(z,z,z);scene.group.rotation.set(-.14*m,cam.ry,cam.rz+(jj?(bi%2?-1:1)*.035*env*m:0));
   scene.group.position.x=jj?Math.sin(t*95)*9*env:0;
   scene.mesh.position.set(600-cam.x,cam.y-700,0);
   scene.u.chrom.value=chrom?4*env*m:0;scene.u.dof.value=dof?m:0;scene.draw();
   o.globalCompositeOperation='source-over';o.drawImage(scene.r.domElement,0,0,720,1280);
   if(disco){o.globalCompositeOperation='lighter';[0,1].forEach(function(n){var c=T.cyc[(bi+1+n)%T.cyc.length],gx=n*720+Math.sin(t*.8+n*2)*120,g=o.createRadialGradient(gx,0,0,gx,0,800);
    g.addColorStop(0,c);g.addColorStop(1,'transparent');o.globalAlpha=Math.min(.4,.1+.25*env);o.fillStyle=g;o.fillRect(0,0,720,1280)});o.globalAlpha=1}
   var pct=Math.round(t/dur*100);bar.style.setProperty('--w',pct+'%');bar.setAttribute('aria-valuenow',pct);
   requestAnimationFrame(frame)}
  document.addEventListener('visibilitychange',hidden);
  rec.start(1000);src.start(start);say('Merekam. Biarkan layar ini tetap terbuka…');frame();
  await done;
  if(rec.failed)throw new Error('Render batal karena halaman ditinggalkan. Coba lagi tanpa pindah aplikasi.');
  var blob=new Blob(parts,{type:type.split(';')[0]});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);
  $('lc-video').src=url;var a=$('lc-dl');a.href=url;a.download='lirik-coding-'+Date.now()+(type.indexOf('mp4')>0?'.mp4':'.webm');
  $('lc-res').hidden=false;say('Video siap · '+(blob.size/1048576).toFixed(1)+' MB','okk');
  window.zpNotification&&window.zpNotification('Lirik Coding','Video siap di-download.','success');
 }catch(e){bar.hidden=true;say(e.message||'Render gagal.','err')}
 finally{document.removeEventListener('visibilitychange',hidden);if(stream)stream.getTracks().forEach(function(x){x.stop()});if(scene)scene.free();ac.close();btn.disabled=false}
});
})();
