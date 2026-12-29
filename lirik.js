/* Lirik Coding: preview MP4/MP3, analisis beat & segmen, render 9:16 di browser. */
(function(){
var THEMES={
 neon_disco:{name:'Neon Disko',bg:'#05060c',ed:'#090b14',bar:'#007acc',kw:'#b967ff',fn:'#38b6ff',pr:'#00f0ff',str:'#ffd166',id:'#ff5e5b',com:'#7c92c6',pu:'#e0eaff',bloom:.5,cyc:['#ff2a85','#00f0ff','#b967ff','#00f5a0']},
 vscode_clean:{name:'VS Code Clean',bg:'#0a0c12',ed:'#161820',bar:'#007acc',kw:'#c586c0',fn:'#dcdcaa',pr:'#4fc1ff',str:'#ce9178',id:'#9cdcfe',com:'#6a9955',pu:'#d4d4d4',bloom:.24,cyc:['#0098ff','#4ec9b0']},
 cyber_violet:{name:'Cyber Violet',bg:'#06040e',ed:'#0c081a',bar:'#7c3aed',kw:'#a78bfa',fn:'#38bdf8',pr:'#22d3ee',str:'#fde047',id:'#f472b6',com:'#9484ba',pu:'#ece8ff',bloom:.46,cyc:['#c084fc','#22d3ee','#f472b6','#fde047']},
 sunset_synth:{name:'Sunset Synth',bg:'#0b0510',ed:'#160a1c',bar:'#ff4d8d',kw:'#ff6b9d',fn:'#ffb86c',pr:'#38bdf8',str:'#ffe066',id:'#ff8e72',com:'#a584a8',pu:'#fff0f6',bloom:.48,cyc:['#ff4d8d','#ff9e44','#ffe066','#a855f7']},
 emerald_matrix:{name:'Emerald Matrix',bg:'#030a07',ed:'#06140e',bar:'#10b981',kw:'#34d399',fn:'#6ee7b7',pr:'#22d3ee',str:'#bef264',id:'#a7f3d0',com:'#5c8a75',pu:'#e6fff3',bloom:.42,cyc:['#10b981','#22d3ee','#bef264','#34d399']},
 crimson_beat:{name:'Crimson Beat',bg:'#0c0406',ed:'#16080b',bar:'#e11d48',kw:'#fb7185',fn:'#f97316',pr:'#38bdf8',str:'#fde047',id:'#fda4af',com:'#9e6b78',pu:'#ffeef2',bloom:.46,cyc:['#e11d48','#fb923c','#fde047','#f43f5e']}
};
var RANDOM_POOL=[
 ['#ff2a85','#00f0ff','#ffd166','#b967ff'],
 ['#00f5a0','#00b4ff','#ff5e7e','#f9f871'],
 ['#a855f7','#ec4899','#38bdf8','#facc15'],
 ['#fb7185','#2dd4bf','#fcd34d','#818cf8'],
 ['#22d3ee','#f43f5e','#a3e635','#c084fc'],
 ['#ff7b00','#ff006e','#00e5ff','#ffea00']
];
var KW=/^(const|let|var|function|return|if|else|await|async|export|default|import|from|new|throw)$/;
var AC_ITEMS=['emit','sync','drop','pulse','vibe','beat'];

function fmtTime(sec){
 sec=Math.max(0,Math.floor(sec||0));
 var m=Math.floor(sec/60),s=sec%60;
 return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;
}
function parseTime(str,fallback){
 var s=String(str||'').trim();if(!s)return fallback;
 if(/^\d+(\.\d+)?$/.test(s))return +s;
 var m=/^(\d+):(\d{1,2}(\.\d+)?)$/.exec(s);
 return m?+m[1]*60+ +m[2]:fallback;
}
function parse(raw,dur){
 var rows=String(raw||'').split('\n').map(function(r){return r.trim()}).filter(Boolean);
 if(!rows.length)rows=['console.log("Hello, World!");','return beat.sync(true);'];
 var usable=Math.max(2,dur-1.8),step=usable/rows.length;
 return rows.map(function(row,i){
  var t0=i*step+.25,t1=Math.min(usable,(i+1)*step+.12),text=row,m=/^([\d.]+)\s*-\s*([\d.]+)\s*\|(.*)$/.exec(row);
  if(m){t0=+m[1];t1=+m[2];text=m[3].trim()}
  if(!/[;(){}]|\/\//.test(text))text='lyric.emit("'+text.replace(/"/g,'\\"')+'");';
  return{t0:Math.max(0,t0),t1:Math.max(Math.max(0,t0)+.3,t1),text:text};
 });
}
function beats(data,sr){
 var hop=Math.max(1,Math.round(sr*.02)),e=[],i,j;
 for(i=0;i+hop*2<=data.length;i+=hop){var s=0;for(j=i;j<i+hop*2;j++)s+=data[j]*data[j];e.push(Math.sqrt(s/(hop*2)))}
 var max=e.reduce(function(a,b){return Math.max(a,b)},1e-9),d=e.map(function(v,k){return Math.max(0,v-(e[k-1]===undefined?v:e[k-1]))/max}),
 md=d.reduce(function(a,b){return Math.max(a,b)},1e-9),sc=e.map(function(v,k){return .55*v/max+.45*d[k]/md}),out=[],last=-99;
 for(i=1;i<sc.length-1;i++)if(sc[i]>.3&&sc[i]>=sc[i-1]&&sc[i]>sc[i+1]&&(i-last)*.02>=.32){out.push([i*.02,Math.min(1,sc[i])]);last=i}
 return out;
}
function pickSegments(allBeats,dur,winLen){
 var win=Math.min(dur,Math.max(5,winLen||20));
 if(dur<=win+2)return[{start:0,end:dur,count:allBeats.length,bpm:estimateBpm(allBeats,dur),score:1,label:'Full lagu'}];
 var step=Math.max(2,Math.round(win/4)),cands=[],t;
 for(t=0;t+win<=dur+.1;t+=step){
  var end=Math.min(dur,t+win),sub=allBeats.filter(function(b){return b[0]>=t&&b[0]<=end});
  if(!sub.length)continue;
  var sum=0,hi=0;sub.forEach(function(b){sum+=b[1];if(b[1]>.65)hi++});
  var avg=sum/sub.length,score=sum*.6+hi*.4+avg*4;
  cands.push({start:t,end:end,count:sub.length,bpm:estimateBpm(sub,end-t),score:score});
 }
 cands.sort(function(a,b){return b.score-a.score});
 var picked=[];
 for(var i=0;i<cands.length&&picked.length<6;i++){
  var c=cands[i],clash=picked.some(function(p){return Math.abs(p.start-c.start)<win*.55});
  if(!clash)picked.push(c);
 }
 picked.sort(function(a,b){return a.start-b.start});
 return picked.map(function(p,idx){
  return{start:p.start,end:p.end,count:p.count,bpm:p.bpm,score:p.score,label:idx===0?'Intro / Awal':p.count>=(picked[0]?picked[0].count:0)?'Beat kuat':'Bagian #'+(idx+1)};
 });
}
function estimateBpm(sub,dur){
 if(sub.length<3)return Math.round(sub.length*60/Math.max(1,dur));
 var gaps=[],i;for(i=1;i<sub.length;i++){var g=sub[i][0]-sub[i-1][0];if(g>=.3&&g<=1.2)gaps.push(g)}
 if(!gaps.length)return 0;
 gaps.sort(function(a,b){return a-b});
 return Math.round(60/gaps[Math.floor(gaps.length/2)]);
}
function alignLinesToOnsets(raw,onsets,segDur){
 var rows=String(raw||'').split('\n').map(function(r){return r.replace(/^[\d.]+\s*-\s*[\d.]+\s*\|\s*/,'').trim()}).filter(Boolean);
 if(!rows.length)return'';
 var usable=Math.max(2,segDur-2.0);
 var cand=onsets.filter(function(b){return b[0]>=.15&&b[0]<=usable}).map(function(b){return b[0]});
 var pts=[],i;
 if(cand.length>=rows.length){
  for(i=0;i<rows.length;i++){pts.push(cand[Math.min(cand.length-1,Math.floor(i*cand.length/rows.length))])}
 }else{
  var step=usable/rows.length;
  for(i=0;i<rows.length;i++)pts.push(.2+i*step);
 }
 return rows.map(function(txt,idx){
  var t0=pts[idx],next=idx<rows.length-1?pts[idx+1]-.08:usable;
  var t1=Math.max(t0+.45,Math.min(usable,next));
  return t0.toFixed(1)+'-'+t1.toFixed(1)+' | '+txt;
 }).join('\n');
}
function makeRandomTheme(){
 var p=RANDOM_POOL[Math.floor(Math.random()*RANDOM_POOL.length)];
 var hue=Math.floor(Math.random()*360);
 return{name:'Acak #'+hue,bg:'hsl('+hue+',35%,4%)',ed:'hsl('+hue+',32%,7%)',bar:p[0],kw:p[3],fn:p[1],pr:p[1],str:p[2],id:p[0],com:'hsl('+hue+',22%,58%)',pu:'#eef4ff',bloom:.48,cyc:p};
}

function snapLinesToVocal(lines,onsets){
 if(!lines.length||!onsets.length)return lines;
 return lines.map(function(l){
  var best=l.t0,minD=.45;
  for(var i=0;i<onsets.length;i++){
   var d=Math.abs(onsets[i][0]-l.t0);
   if(d<minD){minD=d;best=onsets[i][0]}
  }
  return{t0:best,t1:Math.max(best+.35,l.t1),text:l.text,code:l.code};
 });
}
function encodeWavBase64(audioBuffer,startSec,endSec,targetSr){
 var srIn=audioBuffer.sampleRate,sr=targetSr||16000;
 var i0=Math.max(0,Math.floor(startSec*srIn)),i1=Math.min(audioBuffer.length,Math.ceil(endSec*srIn));
 var lenIn=Math.max(1,i1-i0),ratio=srIn/sr,lenOut=Math.max(1,Math.floor(lenIn/ratio));
 var chs=audioBuffer.numberOfChannels,L=audioBuffer.getChannelData(0),R=chs>1?audioBuffer.getChannelData(1):null;
 var buf=new ArrayBuffer(44+lenOut*2),dv=new DataView(buf);
 function ws(o,s){for(var i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i))}
 ws(0,'RIFF');dv.setUint32(4,36+lenOut*2,true);ws(8,'WAVE');ws(12,'fmt ');
 dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);
 dv.setUint32(24,sr,true);dv.setUint32(28,sr*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);
 ws(36,'data');dv.setUint32(40,lenOut*2,true);
 for(var i=0;i<lenOut;i++){
  var idx=i0+Math.floor(i*ratio),s=R?(L[idx]+R[idx])*.5:L[idx];
  s=Math.max(-1,Math.min(1,s));dv.setInt16(44+i*2,s<0?s*0x8000:s*0x7fff,true);
 }
 var bytes=new Uint8Array(buf),bin='',step=8192;
 for(var j=0;j<bytes.length;j+=step)bin+=String.fromCharCode.apply(null,bytes.subarray(j,j+step));
 return btoa(bin);
}
if(typeof document==='undefined'){module.exports={parse:parse,beats:beats,pickSegments:pickSegments,alignLinesToOnsets:alignLinesToOnsets,snapLinesToVocal:snapLinesToVocal,encodeWavBase64:encodeWavBase64,fmtTime:fmtTime,parseTime:parseTime};return}

var $=function(i){return document.getElementById(i)},form=$('lc-form');if(!form)return;
function say(t,c){$('lc-msg').textContent=t;$('lc-msg').className='tl-m'+(c?' '+c:'')}
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}

var activeThemeKey='neon_disco',customTheme=null;
var url=null,prevUrl=null,decodedAudio=null,allBeats=[],vocalOnsets=[],segments=[],segStart=0,segEnd=20,segStopTimer=null,lastExtKey="",cachedLines=[],selectedFile=null;

function currentTheme(){return customTheme||THEMES[activeThemeKey]||THEMES.neon_disco}
function renderThemeGrid(){
 var grid=$('lc-theme-grid');grid.innerHTML='';
 Object.keys(THEMES).forEach(function(k){
  var T=THEMES[k],b=document.createElement('button');
  b.type='button';b.className='lc-theme-card';b.dataset.theme=k;
  b.setAttribute('aria-pressed',!customTheme&&activeThemeKey===k?'true':'false');
  b.innerHTML='<span class="lc-sw"><i style="background:'+T.bg+';border:1px solid rgba(128,128,128,.35)"></i><i style="background:'+T.kw+'"></i><i style="background:'+T.pr+'"></i><i style="background:'+T.str+'"></i></span><span>'+T.name+'</span>';
  b.onclick=function(){
   customTheme=null;activeThemeKey=k;$('lc-theme').value=k;renderThemeGrid();
   var isClean=k==='vscode_clean';
   ['lc-jj','lc-disco','lc-orbs','lc-chrom'].forEach(function(id){$(id).checked=!isClean});
  };
  grid.appendChild(b);
 });
}
renderThemeGrid();

$('lc-theme-rand').onclick=function(){
 var keys=Object.keys(THEMES);
 if(!customTheme&&Math.random()<.55){
  var pick=keys[Math.floor(Math.random()*keys.length)];
  activeThemeKey=pick;customTheme=null;$('lc-theme').value=pick;
  say('Tema diacak: '+THEMES[pick].name,'okk');
 }else{
  customTheme=makeRandomTheme();$('lc-theme').value='random';
  say('Tema neon acak dibuat ('+customTheme.name+')','okk');
 }
 renderThemeGrid();
};
$('lc-eff-all').onclick=function(){
 var ids=['lc-jj','lc-disco','lc-orbs','lc-chrom','lc-dof','lc-pop','lc-ide','lc-term'];
 var allOn=ids.every(function(i){return $(i).checked});
 ids.forEach(function(i){$(i).checked=!allOn});
 this.textContent=allOn?'Semua aktif':'Matikan semua';
};

function getPreviewEl(){return !$('lc-prev-vid').hidden?$('lc-prev-vid'):$('lc-prev-aud')}
function stopSegPreview(){if(segStopTimer){clearInterval(segStopTimer);segStopTimer=null}}

function renderBeatChips(){
 var box=$('lc-beat-list');box.innerHTML='';
 if(!segments.length){box.innerHTML='<p class="lc-meta">Beat belum terdeteksi. Atur menit mulai & selesai manual.</p>';return}
 var topScore=segments.reduce(function(m,s){return Math.max(m,s.score)},0);
 segments.forEach(function(s,idx){
  var b=document.createElement('button');b.type='button';b.className='lc-beat-chip';
  var isSel=Math.abs(segStart-s.start)<.5&&Math.abs(segEnd-s.end)<.5;
  b.setAttribute('aria-pressed',isSel?'true':'false');
  var tag=s.score>=topScore*.92?'Beat terbaik':'#'+(idx+1);
  b.innerHTML='<b>'+fmtTime(s.start)+' – '+fmtTime(s.end)+'</b><span>'+tag+' · '+s.count+' beat'+(s.bpm?' · '+s.bpm+' BPM':'')+'</span>';
  b.onclick=function(){
   segStart=s.start;segEnd=s.end;
   $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
   var el=getPreviewEl();el.currentTime=segStart;
   renderBeatChips();
  };
  box.appendChild(b);
 });
}
function refreshSegments(){
 if(!decodedAudio)return;
 var win=+$('lc-win-len').value||20;
 segments=pickSegments(allBeats,decodedAudio.duration,win);
 if(segments.length){
  var best=segments.reduce(function(a,b){return b.score>a.score?b:a},segments[0]);
  segStart=best.start;segEnd=best.end;
  $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
 }else{
  segStart=0;segEnd=Math.min(decodedAudio.duration,win);
  $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
 }
 renderBeatChips();
}
$('lc-win-len').onchange=refreshSegments;
['lc-start','lc-end'].forEach(function(id){
 $(id).onchange=function(){
  if(!decodedAudio)return;
  segStart=Math.max(0,Math.min(decodedAudio.duration-1,parseTime($('lc-start').value,segStart)));
  segEnd=Math.max(segStart+2,Math.min(decodedAudio.duration,parseTime($('lc-end').value,segEnd)));
  $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
  renderBeatChips();
 };
});
$('lc-play-seg').onclick=function(){
 if(!decodedAudio)return;
 var el=getPreviewEl();stopSegPreview();
 el.currentTime=segStart;el.play().catch(function(){});
 segStopTimer=setInterval(function(){if(el.currentTime>=segEnd){el.pause();stopSegPreview()}},120);
};


async function extractLyrics(s0,s1){
 if(s1-s0>60)throw new Error('Durasi potongan maksimal 60 detik.');
 var audioBase64=encodeWavBase64(decodedAudio,s0,s1,16000);
 var res=await fetch('/.netlify/functions/lirik-transcribe',{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({audioBase64:audioBase64,mimeType:'audio/wav',duration:s1-s0})
 });
 var data=await res.json().catch(function(){return{}});
 if(!res.ok||!data.success){
  var hint=res.status===404?'Function lirik-transcribe belum ter-deploy.':res.status===503?'GEMINI_API_KEY belum diset di Netlify.':(res.status===502||res.status===504)?'Server transkripsi timeout. Coba potongan 15–20 detik.':'';
  throw new Error(data.message||hint||'Gagal ekstrak lirik dari audio (HTTP '+res.status+').');
 }
 var subV=vocalOnsets.filter(function(b){return b[0]>=s0&&b[0]<=s1}).map(function(b){return[b[0]-s0,b[1]]});
 var snapped=snapLinesToVocal(data.lines||[],subV);
 if(!snapped.length){
  say('Vokal tidak terdeteksi pada klip ini. Pakai baris beat drop default.');
  cachedLines=parse('0.2-3.0 | // instrumental beat drop\n3.2-6.5 | const vibe = beat.sync(true);\n6.8-10.2 | return drop.ignite();',s1-s0);
 }else{
  var PAT=['i.sing("','mood.set("','const feel = "','lyric.emit("','vibe.play("','return hold("'];
  var SUF=['");','");','";','");','");','");'];
  cachedLines=snapped.map(function(l,idx){
   var raw=(l.code||l.text||'').trim();
   var quoted=/^const\s+vibe\s*=\s*"([^"]+)"/.exec(raw);
   if(quoted)raw=PAT[idx%PAT.length]+quoted[1].replace(/"/g,'\\"')+SUF[idx%SUF.length];
   else if(!/[;(){}]|\/\//.test(raw))raw=PAT[idx%PAT.length]+raw.replace(/"/g,'\\"')+SUF[idx%SUF.length];
   return{t0:Math.max(0,l.t0),t1:Math.max(Math.max(0,l.t0)+.35,l.t1),text:raw,lyric:l.text||''};
  });
 }
 lastExtKey=s0.toFixed(1)+'-'+s1.toFixed(1);
 return cachedLines;
}
function handleFile(f){
 if(!f)return;
 selectedFile=f;cachedLines=[];lastExtKey='';
 $('lc-dn').textContent=f.name;
 $('lc-ds').textContent=(f.size/1048576).toFixed(1)+' MB · '+(f.type||'audio/video');
 $('lc-audio').dispatchEvent(new Event('lc-load'));
}
var dz=$('lc-dz');
['dragenter','dragover'].forEach(function(ev){dz.addEventListener(ev,function(e){e.preventDefault();dz.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){dz.addEventListener(ev,function(e){e.preventDefault();dz.classList.remove('over')})});
dz.addEventListener('drop',function(e){if(e.dataTransfer&&e.dataTransfer.files[0])handleFile(e.dataTransfer.files[0])});
dz.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('lc-audio').click()}});
$('lc-audio').addEventListener('change',function(){if(this.files[0])handleFile(this.files[0])});
$('lc-audio').addEventListener('lc-load',async function(){
 var f=selectedFile;if(!f)return;
 stopSegPreview();
 if(f.size>40*1048576){say('File maksimal 40 MB.','err');return}
 if(prevUrl)URL.revokeObjectURL(prevUrl);
 prevUrl=URL.createObjectURL(f);
 var isVid=/^video\//.test(f.type)||/\.mp4$/i.test(f.name);
 var v=$('lc-prev-vid'),a=$('lc-prev-aud');
 v.hidden=!isVid;a.hidden=isVid;
 if(isVid){v.src=prevUrl;a.removeAttribute('src')}else{a.src=prevUrl;v.removeAttribute('src')}
 $('lc-prev-wrap').hidden=false;
 $('lc-audio-meta').textContent='Menganalisis beat & vokal…';
 $('lc-beat-list').innerHTML='';lastExtKey='';cachedLines=[];
 var ac=null;
 try{
  var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();
  decodedAudio=await ac.decodeAudioData(await f.arrayBuffer());
  var dur=decodedAudio.duration,sr=8000,len=Math.ceil(dur*sr);
  // Kick/bass 25-160 Hz
  var offB=new OfflineAudioContext(1,len,sr),sB=offB.createBufferSource(),lp=offB.createBiquadFilter(),hp=offB.createBiquadFilter();
  sB.buffer=decodedAudio;hp.type='highpass';hp.frequency.value=25;lp.type='lowpass';lp.frequency.value=160;
  sB.connect(hp);hp.connect(lp);lp.connect(offB.destination);sB.start();
  allBeats=beats((await offB.startRendering()).getChannelData(0),sr);
  // Center-channel vocal prominence 350-3200 Hz
  var offV=new OfflineAudioContext(1,len,sr),sV=offV.createBufferSource(),bp=offV.createBiquadFilter();
  var mono=decodedAudio;
  if(decodedAudio.numberOfChannels>=2){
   mono=offV.createBuffer(1,decodedAudio.length,decodedAudio.sampleRate);
   var L=decodedAudio.getChannelData(0),R=decodedAudio.getChannelData(1),M=mono.getChannelData(0);
   for(var i=0;i<L.length;i++)M[i]=(L[i]+R[i])*.5-.5*Math.abs((L[i]-R[i])*.5);
  }
  sV.buffer=mono;bp.type='bandpass';bp.frequency.value=1100;bp.Q.value=.7;
  sV.connect(bp);bp.connect(offV.destination);sV.start();
  vocalOnsets=beats((await offV.startRendering()).getChannelData(0),sr);
  refreshSegments();
  
  $('lc-audio-meta').textContent='Durasi '+fmtTime(dur)+' · '+allBeats.length+' beat terdeteksi · '+vocalOnsets.length+' titik vokal';
  say('File siap. Pilih bagian beat di atas lalu buat video.','okk');
 }catch(e){
  decodedAudio=null;
  $('lc-audio-meta').textContent='File gagal dianalisis. Coba MP3, WAV, atau MP4 lain.';
  say(e.message||'Audio tidak bisa dibaca.','err');
 }finally{if(ac)ac.close().catch(function(){})}
});

function color(tok,prev,next,T){return tok.indexOf('//')===0?T.com:/^["']/.test(tok)?T.str:KW.test(tok)?T.kw:/^[A-Za-z_]/.test(tok)?(next==='('?T.fn:prev==='.'?T.pr:T.id):T.pu}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawPlate(x,ov,ox,t,lines,T,title,dur,opts){
 var i,active=0,cur={x:200,y:250};
 for(i=0;i<lines.length;i++)if(t>=lines[i].t0)active=i;
 var scroll=Math.max(0,(active-7)*70);
 // Deep OLED editor background
 x.fillStyle='#05060a';x.fillRect(0,0,1200,1400);
 x.fillStyle=T.ed;x.globalAlpha=.45;x.fillRect(72,80,1128,1270);x.globalAlpha=1;
 ox.clearRect(0,0,1200,1400);
 // Left VS Code activity sidebar
 x.fillStyle='#090b12';x.fillRect(0,80,72,1270);
 x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=1;x.beginPath();x.moveTo(72,80);x.lineTo(72,1350);x.stroke();
 x.strokeStyle='rgba(255,255,255,.32)';x.lineWidth=2;
 [120,185,250,315].forEach(function(yy,k){
  if(k===0){x.strokeStyle=T.pr;x.strokeRect(22,yy,26,28);x.strokeStyle='rgba(255,255,255,.32)'}
  else if(k===1){x.beginPath();x.arc(33,yy+12,10,0,6.28);x.stroke();x.beginPath();x.moveTo(41,yy+20);x.lineTo(49,yy+28);x.stroke()}
  else if(k===2){x.strokeRect(22,yy,12,12);x.strokeRect(36,yy+14,12,12)}
  else{x.strokeRect(22,yy,26,22)}
 });
 // Chrome tab header + dots + breadcrumb
 x.fillStyle='#0b0e16';x.fillRect(0,0,1200,80);
 ['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,idx){x.fillStyle=c;x.beginPath();x.arc(36+idx*24,40,7,0,6.28);x.fill()});
 x.textBaseline='top';x.font='bold 22px monospace';x.fillStyle=T.pu;x.fillText('TS  '+title,132,29);
 x.fillStyle=T.bar;x.fillRect(122,76,270,4);
 x.font='18px monospace';x.fillStyle=T.com;x.fillText('src › lyrics › '+title+'  — Visual Studio Code',96,96);
 // Status bar
 x.fillStyle=T.bar;x.fillRect(0,1350,1200,50);x.font='bold 21px monospace';x.fillStyle='#fff';
 x.fillText('main*   TypeScript   UTF-8   Ln '+(active+5)+'   ✓ 200 OK',28,1365);
 // Header scaffold lines (comment + import + function)
 var hdr=[
  {n:1,t:'// '+title.replace(/\.ts$/i,'')+' — Auto Lyric Edit',c:T.com},
  {n:2,t:'import { vibe, neon, beat } from "@resumi/night";',c:null},
  {n:4,t:'function playTrack() { // REFF',c:null}
 ];
 x.save();x.beginPath();x.rect(72,126,1128,1008);x.clip();
 hdr.forEach(function(h,hi){
  var hy=152+hi*54-scroll;
  if(hy<90||hy>1140)return;
  x.globalAlpha=.45;x.font='bold 28px monospace';
  x.fillStyle='#546084';x.fillText(String(h.n),96,hy);
  if(h.c){x.fillStyle=h.c;x.fillText(h.t,160,hy)}
  else{
   var px0=160,ht=h.t.match(/\/\/.*|"[^"]*"|[A-Za-z_]\w*|./g)||[];
   ht.forEach(function(tk,k){x.fillStyle=color(tk,ht[k-1],ht[k+1],T);x.fillText(tk,px0,hy);px0+=x.measureText(tk).width});
  }
 });
 x.globalAlpha=1;
 // Build autocomplete words from real extracted lyrics
 var acPool=[];
 lines.forEach(function(ln){
  String(ln.lyric||ln.text||'').replace(/[^A-Za-z0-9 ]+/g,' ').split(/\s+/).forEach(function(w){
   if(w.length>=3&&acPool.indexOf(w)===-1&&acPool.length<12)acPool.push(w);
  });
 });
 if(!acPool.length)acPool=AC_ITEMS;
 var BADGES=['✓ beat synced','✓ neon: 100%','! DROP INCOMING','✓ 200 OK'];
 var showAc=false,acCol=T.pr,acItems=acPool.slice(0,3);
 lines.forEach(function(l,n){
  if(t<l.t0&&n>0)return;
  var y=336+n*70-scroll;
  var prog=t<l.t0?0:Math.min(1,(t-l.t0)/Math.max(.25,l.t1-l.t0));
  var shown=t<l.t0?0:Math.ceil(prog*l.text.length),px=172,pos=0;
  var toks=l.text.match(/\/\/.*|"(\\.|[^"\\])*"?|'(\\.|[^'\\])*'?|[A-Za-z_]\w*|./g)||[];
  var isActive=n===active;
  if(isActive){
   var sp=x.createLinearGradient(72,y-10,1200,y-10);
   sp.addColorStop(0,'rgba(72,110,200,.24)');sp.addColorStop(1,'rgba(72,110,200,.02)');
   x.fillStyle=sp;x.fillRect(72,y-10,1128,60);
  }
  x.font='bold 34px monospace';
  var size=Math.max(18,Math.min(34,34*920/Math.max(1,x.measureText(l.text).width)));
  x.font='bold '+size+'px monospace';
  x.fillStyle=isActive?T.pu:'#546084';x.globalAlpha=isActive?1:.45;
  x.fillText(String(n+5),96,y);
  toks.forEach(function(tk,k){
   if(pos>=shown)return;
   var vis=tk.slice(0,shown-pos),w=x.measureText(vis).width,c=color(tk,toks[k-1],toks[k+1],T);
   var isTypingTok=isActive&&pos+tk.length>=shown&&shown<l.text.length&&tk.trim().length>0;
   if(isTypingTok){
    if(opts.pop&&tk.length>1){
     // Rounded neon glow pill around active token
     ox.save();rr(ox,px-8,y-6,w+16,size+14,10);
     ox.fillStyle=c;ox.globalAlpha=.20;ox.fill();
     ox.strokeStyle=c;ox.globalAlpha=.85;ox.lineWidth=2;ox.stroke();
     // Sparkle cross-stars + dots
     for(var pi=0;pi<5;pi++){
      var ph=(t*5.5+pi*1.3+k)%1,oxp=px+w*(pi/4)+Math.sin(t*11+pi*3)*14,oyp=y-ph*30;
      ox.fillStyle=pi%2?'#fff':c;ox.globalAlpha=.9*(1-ph);
      if(pi%2===0){ox.fillRect(oxp-4,oyp-1,8,2);ox.fillRect(oxp-1,oyp-4,2,8)}
      else{ox.beginPath();ox.arc(oxp,oyp,2.4*(1-ph)+.7,0,6.28);ox.fill()}
     }
     ox.restore();
     var tokAge=(shown-pos)/Math.max(1,tk.length);
     if(tokAge<.45){
      var f=vis[0],sc=1.55-.55*(tokAge/.45);
      x.save();x.translate(px+8,y+size/2);x.scale(sc,sc);
      x.fillStyle='#fff';x.fillText(f,-8,-size/2);x.restore();
      x.fillStyle=c;x.fillText(vis.slice(1),px+x.measureText(f).width,y);
      px+=w;pos+=tk.length;return;
     }
    }
    if(opts.ide&&vis.length>=2&&k>0){showAc=true;acCol=c;acItems=acPool.slice(n%Math.max(1,acPool.length-2),n%Math.max(1,acPool.length-2)+3);if(!acItems.length)acItems=acPool.slice(0,3)}
   }
   x.globalAlpha=isActive?1:.42;
   x.fillStyle=c;x.fillText(vis,px,y);
   px+=w;pos+=tk.length;
  });
  x.globalAlpha=1;
  // Crisp rounded status badge instead of ugly red squiggle
  if(opts.ide&&shown>=l.text.length*.65&&t<dur-2.2){
   var bTxt=BADGES[n%BADGES.length],bCol=n%3===2?'#ffd166':n%3===1?'#00f5a0':'#38bdf8';
   x.font='bold 16px monospace';var bw=x.measureText(bTxt).width+24;
   if(px+16+bw<1180){
    x.save();rr(x,px+16,y+3,bw,28,8);
    x.fillStyle=bCol;x.globalAlpha=.14;x.fill();
    x.strokeStyle=bCol;x.globalAlpha=.7;x.lineWidth=1.5;x.stroke();
    x.globalAlpha=1;x.fillStyle=bCol;x.fillText(bTxt,px+28,y+9);x.restore();
   }
  }
  if(isActive){cur={x:px,y:y};x.fillStyle=Math.sin(t*14)>-.5?'#fff':T.pr;x.fillRect(px+4,y-4,4,size+10)}
 });
 // Closing brace at end
 if(t>dur-2.6){
  var cy=336+lines.length*70-scroll;
  x.font='bold 34px monospace';x.fillStyle=T.pu;x.fillText('}',160,cy);
 }
 // Context-aware autocomplete popup with matching token color border
 if(showAc&&opts.ide&&t<dur-2.2){
  var ax=Math.min(860,Math.max(150,cur.x-20)),ay=Math.min(960,cur.y+48);
  x.save();rr(x,ax,ay,250,104,10);
  x.fillStyle='rgba(10,14,24,.95)';x.fill();
  x.strokeStyle=acCol;x.lineWidth=2;x.stroke();
  x.font='18px monospace';
  acItems.forEach(function(it,idx){
   var yy=ay+12+idx*28;
   if(idx===0){x.fillStyle=acCol;x.globalAlpha=.20;x.fillRect(ax+4,yy-3,242,26);x.globalAlpha=1}
   x.fillStyle=idx===0?'#fff':T.pu;x.fillText('◆ '+it.slice(0,18),ax+14,yy);
  });
  x.restore();
 }
 x.restore();
 x.drawImage(ov,0,0);
 if(opts.term&&t>dur-2.4){
  x.fillStyle='rgba(5,7,14,.96)';x.fillRect(72,1135,1128,215);
  x.fillStyle=T.bar;x.fillRect(72,1135,1128,3);
  x.font='bold 19px monospace';x.fillStyle=T.com;x.fillText('TERMINAL   OUTPUT   PROBLEMS (0)   DEBUG CONSOLE',100,1150);
  x.font='bold 24px monospace';x.fillStyle=T.pu;x.fillText('$ tsc '+title+' && node dist.js',100,1194);
  x.fillStyle='#00f5a0';x.fillText('✓ compiled cleanly ['+lines.length+' lines · beat synced]',100,1240);
  x.fillStyle=T.pr;x.fillText('› status: 200 OK // ready 9:16 vertical export',100,1288);
 }
 return{line:active,cur:cur};
}

function makeScene(plate,T){
 var r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});r.setSize(720,1280,false);r.setClearColor(T.bg);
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
 return{r:r,tex:tex,u:u,mesh:mesh,group:group,draw:function(){tex.needsUpdate=true;r.render(scene,cam)},free:function(){tex.dispose();mesh.geometry.dispose();mesh.material.dispose();r.dispose();r.forceContextLoss()}};
}

form.addEventListener('submit',async function(ev){
 ev.preventDefault();
 stopSegPreview();
 var f=selectedFile||$('lc-audio').files[0],btn=$('lc-go'),bar=$('lc-bar'),AC=window.AudioContext||window.webkitAudioContext;
 if(!f)return say('Pilih file MP4/MP3 dulu.','err');
 if(!decodedAudio)return say('Tunggu analisis beat selesai dulu.','err');
 if(!window.THREE)return say('Mesin 3D belum termuat. Cek koneksi lalu muat ulang halaman.','err');
 if(!window.MediaRecorder||!mk(1,1).captureStream)return say('Browser ini belum bisa merekam video. Pakai Chrome atau Safari terbaru.','err');
 var s0=Math.max(0,Math.min(decodedAudio.duration-1,parseTime($('lc-start').value,segStart)));
 var s1=Math.max(s0+2,Math.min(decodedAudio.duration,parseTime($('lc-end').value,segEnd)));
 var dur=s1-s0;
 var segBeats=allBeats.filter(function(b){return b[0]>=s0&&b[0]<=s1}).map(function(b){return[b[0]-s0,b[1]]});
 var segKey=s0.toFixed(1)+'-'+s1.toFixed(1);
 if(!cachedLines.length||lastExtKey!==segKey){
  btn.disabled=true;bar.hidden=false;bar.style.setProperty('--w','8%');say('Mengidentifikasi lirik dari '+fmtTime(s0)+'–'+fmtTime(s1)+'…');
  try{await extractLyrics(s0,s1)}catch(err){bar.hidden=true;btn.disabled=false;return say(err.message||'Ekstrak lirik gagal.','err')}
  say('Lirik teridentifikasi ('+cachedLines.length+' baris). Mulai render video…');
 }
 var T=currentTheme(),title=$('lc-title').value.trim()||'lyric.ts',lines=cachedLines;
 var opts={jj:$('lc-jj').checked,disco:$('lc-disco').checked,orbs:$('lc-orbs').checked,chrom:$('lc-chrom').checked,dof:$('lc-dof').checked,pop:$('lc-pop').checked,ide:$('lc-ide').checked,term:$('lc-term').checked};
 var fps=+$('lc-fps').value||30;
 var ac=new AC(),scene,rec,stream,hidden=function(){if(document.hidden&&rec&&rec.state==='recording'){rec.failed=true;rec.stop()}};
 await ac.resume().catch(function(){});btn.disabled=true;$('lc-res').hidden=true;bar.hidden=false;bar.style.setProperty('--w','2%');
 try{
  var plate=mk(1200,1400),px=plate.getContext('2d'),ov=mk(1200,1400),ox=ov.getContext('2d'),out=mk(720,1280),o=out.getContext('2d');
  scene=makeScene(plate,T);
  stream=out.captureStream(fps);var dest=ac.createMediaStreamDestination(),src=ac.createBufferSource();
  src.buffer=decodedAudio;src.connect(dest);var atr=dest.stream.getAudioTracks()[0];if(atr)stream.addTrack(atr);
  var type=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm;codecs=vp8','video/webm'].find(function(m){return MediaRecorder.isTypeSupported(m)});
  var recOpts={videoBitsPerSecond:6e6};if(type)recOpts.mimeType=type;
  rec=new MediaRecorder(stream,recOpts);var parts=[];
  rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
  var done=new Promise(function(ok,no){rec.onstop=ok;rec.onerror=function(){no(new Error('Perekaman gagal.'))}});
  var cam={x:250,y:200,z:1.28,ry:.25,rz:-.08},start=ac.currentTime+.1,perfStart=performance.now()+100,frames=0,bi=-1;
  function frame(){
   if(rec.state!=='recording')return;
   var t=Math.max(0,ac.currentTime-start,(performance.now()-perfStart)/1000);frames++;if(t>=dur){rec.stop();return}
   while(segBeats[bi+1]&&segBeats[bi+1][0]<=t)bi++;
   var env=bi<0?0:segBeats[bi][1]*Math.exp(-(t-segBeats[bi][0])/.14);
   var info=drawPlate(px,ov,ox,t,lines,T,title,dur,opts);
   var pull=opts.term?Math.min(1,Math.max(0,(t-(dur-2.2))/1.6)):0;
   var side=info.line%2?-1:1,m=1-pull,k=.11;
   var fitZ=0.58;
   var to={x:Math.max(300,Math.min(760,info.cur.x-110))*m+600*pull,y:(info.cur.y+20)*m+700*pull,z:1.38*m+fitZ*pull,ry:side*.24*m,rz:side*-.07*m};
   for(var p in cam)cam[p]+=(to[p]-cam[p])*k;
   var z=cam.z+(opts.jj?.16*env*m:0);
   scene.group.scale.set(z,z,z);
   scene.group.rotation.set(-.12*m,cam.ry,cam.rz+(opts.jj?(bi%2?-1:1)*.045*env*m:0));
   scene.group.position.set(opts.jj?Math.sin(t*92)*10*env*m:0,opts.jj?Math.cos(t*76)*6*env*m:0,0);
   scene.mesh.position.set(600-cam.x,cam.y-700,0);
   scene.u.chrom.value=opts.chrom?4.2*env*m:0;scene.u.dof.value=opts.dof?m:0;scene.draw();
   o.globalCompositeOperation='source-over';o.drawImage(scene.r.domElement,0,0,720,1280);
   // Soft radial atmospheric disco wash + neon falling rain streaks
   if(opts.disco){
    o.globalCompositeOperation='lighter';
    [0,1].forEach(function(n){
     var c=T.cyc[(Math.max(0,bi)+n)%T.cyc.length];
     var gx=n?640:80,gy=160+Math.sin(t*.7+n*2)*90;
     var gr=o.createRadialGradient(gx,gy,0,gx,gy,540);
     gr.addColorStop(0,c);gr.addColorStop(1,'transparent');
     o.globalAlpha=Math.min(.22,.07+.14*env);
     o.fillStyle=gr;o.fillRect(0,0,720,1280);
    });
    for(var ri=0;ri<26;ri++){
     var rc=T.cyc[ri%T.cyc.length],rx=(ri*97+31)%720;
     var ry=((ri*193)+t*(240+(ri%5)*55))%1360-60,rl=18+(ri%4)*11;
     o.globalAlpha=.26+(ri%3)*.12;o.fillStyle=rc;o.fillRect(rx,ry,2.2,rl);
    }
    if(env>.58){o.fillStyle=T.cyc[Math.max(0,bi)%T.cyc.length];o.globalAlpha=(env-.58)*.13;o.fillRect(0,0,720,1280)}
    o.globalAlpha=1;
   }
   // Drifting disco bokeh orbs
   if(opts.orbs){
    o.globalCompositeOperation='lighter';
    for(var oi=0;oi<5;oi++){
     var oc=T.cyc[(Math.max(0,bi)+oi)%T.cyc.length];
     var oxb=(oi*180+Math.sin(t*.45+oi*1.6)*140+720)%720;
     var oyb=(oi*290+t*28*(oi%2?1:-1)+12800)%1280;
     var rad=45+oi*14+env*42,og=o.createRadialGradient(oxb,oyb,0,oxb,oyb,rad);
     og.addColorStop(0,oc);og.addColorStop(1,'transparent');
     o.globalAlpha=.09+.11*env;o.fillStyle=og;o.beginPath();o.arc(oxb,oyb,rad,0,6.28);o.fill();
    }
    o.globalAlpha=1;
   }
   var pct=Math.round(t/dur*100);bar.style.setProperty('--w',pct+'%');bar.setAttribute('aria-valuenow',pct);
   requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',hidden);
  rec.start(1000);src.start(start,s0,dur);say('Merekam bagian '+fmtTime(s0)+'–'+fmtTime(s1)+'. Biarkan layar tetap terbuka…');frame();
  await done;
  if(rec.failed)throw new Error('Render batal karena halaman ditinggalkan. Coba lagi tanpa pindah aplikasi.');
  var outType=rec.mimeType||type||'video/webm';
  var blob=new Blob(parts,{type:outType.split(';')[0]});
  if(!parts.length||blob.size<10240)throw new Error('Hasil rekaman kosong ('+Math.round(blob.size/1024)+' KB, '+frames+' frame). Coba ulangi di Chrome terbaru.');
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);
  $('lc-video').src=url;var a=$('lc-dl');a.href=url;a.download='lirik-coding-'+Date.now()+(outType.indexOf('mp4')>=0?'.mp4':'.webm');
  $('lc-res').hidden=false;say('Video siap · '+fmtTime(dur)+' · '+(blob.size/1048576).toFixed(1)+' MB','okk');
  window.zpNotification&&window.zpNotification('Lirik Coding','Video siap di-download.','success');
 }catch(e){bar.hidden=true;say(e.message||'Render gagal.','err')}
 finally{document.removeEventListener('visibilitychange',hidden);if(stream)stream.getTracks().forEach(function(x){x.stop()});if(scene)scene.free();ac.close().catch(function(){});btn.disabled=false}
});
})();
