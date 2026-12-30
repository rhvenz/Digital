/* Lirik Coding: pipeline otomatis MP4/MP3 -> evaluasi beat -> ekstrak & cek lirik -> render 9:16 ala VS Code (24/30/60/90 fps). */
(function(){
var THEMES={
 neon_disco:{name:'Neon Disko',bg:'#05060c',ed:'#090b14',bar:'#007acc',kw:'#b967ff',fn:'#38b6ff',pr:'#00f0ff',str:'#ffd166',id:'#ff5e5b',com:'#7c92c6',pu:'#e0eaff',bloom:.5,cyc:['#ff2a85','#00f0ff','#b967ff','#00f5a0'],pkg:'@resumi/night',tag:'Neon Disko Edition',fnName:'playTrack',folder:'lyrics'},
 vscode_clean:{name:'VS Code Clean',bg:'#0a0c12',ed:'#161820',bar:'#007acc',kw:'#c586c0',fn:'#dcdcaa',pr:'#4fc1ff',str:'#ce9178',id:'#9cdcfe',com:'#6a9955',pu:'#d4d4d4',bloom:.24,cyc:['#0098ff','#4ec9b0'],pkg:'@vscode/clean',tag:'Clean Edition',fnName:'playSession',folder:'src'},
 cyber_violet:{name:'Cyber Violet',bg:'#06040e',ed:'#0c081a',bar:'#7c3aed',kw:'#a78bfa',fn:'#38bdf8',pr:'#22d3ee',str:'#fde047',id:'#f472b6',com:'#9484ba',pu:'#ece8ff',bloom:.46,cyc:['#c084fc','#22d3ee','#f472b6','#fde047'],pkg:'@cyber/violet',tag:'Cyber Violet',fnName:'cyberLoop',folder:'cyber'},
 sunset_synth:{name:'Sunset Synth',bg:'#0b0510',ed:'#160a1c',bar:'#ff4d8d',kw:'#ff6b9d',fn:'#ffb86c',pr:'#38bdf8',str:'#ffe066',id:'#ff8e72',com:'#a584a8',pu:'#fff0f6',bloom:.48,cyc:['#ff4d8d','#ff9e44','#ffe066','#a855f7'],pkg:'@synth/sunset',tag:'Synthwave Edition',fnName:'sunsetDrive',folder:'synth'},
 emerald_matrix:{name:'Emerald Matrix',bg:'#030a07',ed:'#06140e',bar:'#10b981',kw:'#34d399',fn:'#6ee7b7',pr:'#22d3ee',str:'#bef264',id:'#a7f3d0',com:'#5c8a75',pu:'#e6fff3',bloom:.42,cyc:['#10b981','#22d3ee','#bef264','#34d399'],pkg:'@matrix/core',tag:'Matrix Code',fnName:'matrixRun',folder:'matrix'},
 crimson_beat:{name:'Crimson Beat',bg:'#0c0406',ed:'#16080b',bar:'#e11d48',kw:'#fb7185',fn:'#f97316',pr:'#38bdf8',str:'#fde047',id:'#fda4af',com:'#9e6b78',pu:'#ffeef2',bloom:.46,cyc:['#e11d48','#fb923c','#fde047','#f43f5e'],pkg:'@crimson/beat',tag:'Crimson Beat',fnName:'beatDrop',folder:'drop'}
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
var AC_ITEMS=['Tokyo','Shibuya','emit','sync','drop','vibe'];
var PROMPT_RULES=[
 {re:/shibuya|tokyo|japan|jepang|sakura|anime|harajuku|rain|hujan/i,theme:{bg:'#05060c',ed:'#090c16',bar:'#00b4ff',kw:'#ff4d8d',fn:'#38b6ff',pr:'#00f0ff',str:'#ffd166',id:'#ff6b81',com:'#7c92c6',pu:'#e8f1ff',bloom:.52,cyc:['#ff2a85','#00f0ff','#ffd166','#38b6ff'],pkg:'@shibuya/night',tag:'Tokyo Rain Edition',fnName:'tokyoNight',folder:'shibuya'}},
 {re:/emerald|matrix|hijau|green|hacker|terminal|cybergreen/i,theme:{bg:'#030a07',ed:'#06140e',bar:'#10b981',kw:'#34d399',fn:'#6ee7b7',pr:'#22d3ee',str:'#bef264',id:'#a7f3d0',com:'#5c8a75',pu:'#e6fff3',bloom:.45,cyc:['#10b981','#22d3ee','#bef264','#34d399'],pkg:'@matrix/core',tag:'Matrix Terminal',fnName:'runMatrix',folder:'matrix'}},
 {re:/merah|red|crimson|lava|fire|api|dark red|blood/i,theme:{bg:'#0c0406',ed:'#16080b',bar:'#e11d48',kw:'#fb7185',fn:'#f97316',pr:'#38bdf8',str:'#fde047',id:'#fda4af',com:'#9e6b78',pu:'#ffeef2',bloom:.48,cyc:['#e11d48','#fb923c','#fde047','#f43f5e'],pkg:'@crimson/fire',tag:'Crimson Edition',fnName:'igniteDrop',folder:'fire'}},
 {re:/sunset|senja|orange|oranye|synth|retro|vapor|80s/i,theme:{bg:'#0b0510',ed:'#160a1c',bar:'#ff4d8d',kw:'#ff6b9d',fn:'#ffb86c',pr:'#38bdf8',str:'#ffe066',id:'#ff8e72',com:'#a584a8',pu:'#fff0f6',bloom:.5,cyc:['#ff4d8d','#ff9e44','#ffe066','#a855f7'],pkg:'@synth/sunset',tag:'Sunset Synth',fnName:'sunsetDrive',folder:'synth'}},
 {re:/ungu|violet|purple|galaxy|galaksi|space|cosmic/i,theme:{bg:'#06040e',ed:'#0c081a',bar:'#7c3aed',kw:'#c084fc',fn:'#38bdf8',pr:'#22d3ee',str:'#fde047',id:'#f472b6',com:'#9484ba',pu:'#ece8ff',bloom:.5,cyc:['#c084fc','#22d3ee','#f472b6','#fde047'],pkg:'@galaxy/pulse',tag:'Cosmic Violet',fnName:'cosmicPulse',folder:'galaxy'}},
 {re:/biru|blue|ice|es|frost|ocean|laut|aqua|sky|langit/i,theme:{bg:'#040912',ed:'#081424',bar:'#0ea5e9',kw:'#38bdf8',fn:'#7dd3fc',pr:'#22d3ee',str:'#e0f2fe',id:'#60a5fa',com:'#6b8cae',pu:'#f0f9ff',bloom:.44,cyc:['#0ea5e9','#22d3ee','#7dd3fc','#818cf8'],pkg:'@ice/horizon',tag:'Sky Ice Edition',fnName:'iceDrift',folder:'ocean'}},
 {re:/gold|emas|kuning|yellow|luxury|vip|amber/i,theme:{bg:'#0a0804',ed:'#141008',bar:'#f59e0b',kw:'#fbbf24',fn:'#fde047',pr:'#38bdf8',str:'#fff3b0',id:'#fb923c',com:'#a08b5c',pu:'#fffbeb',bloom:.46,cyc:['#f59e0b','#fde047','#fb923c','#00f0ff'],pkg:'@gold/stage',tag:'Gold Edition',fnName:'goldHour',folder:'gold'}},
 {re:/clean|minimal|polos|simple|tenang|calm|lo-?fi|santai/i,theme:{bg:'#0a0c12',ed:'#141720',bar:'#007acc',kw:'#c586c0',fn:'#dcdcaa',pr:'#4fc1ff',str:'#ce9178',id:'#9cdcfe',com:'#6a9955',pu:'#d4d4d4',bloom:.22,cyc:['#0098ff','#4ec9b0'],pkg:'@clean/studio',tag:'Clean Studio',fnName:'chillTrack',folder:'clean'}}
];
var COLOR_WORDS=[
 ['pink','#ff4d8d'],['magenta','#ff2a85'],['cyan','#00f0ff'],['aqua','#00f0ff'],['tosca','#2dd4bf'],
 ['hijau','#00f5a0'],['green','#00f5a0'],['biru','#38bdf8'],['blue','#38bdf8'],['ungu','#b967ff'],
 ['purple','#b967ff'],['violet','#a78bfa'],['kuning','#ffd166'],['yellow','#ffd166'],['emas','#fbbf24'],
 ['gold','#fbbf24'],['merah','#ff4d5a'],['red','#ff4d5a'],['putih','#f1f5f9'],['white','#f1f5f9'],['oranye','#ff9e44'],['orange','#ff9e44']
];

function applyThemePrompt(prompt,baseTheme){
 var p=String(prompt||'').trim();
 if(!p)return baseTheme;
 var T=Object.assign({},baseTheme,{cyc:baseTheme.cyc.slice()});
 PROMPT_RULES.forEach(function(r){if(r.re.test(p))Object.assign(T,r.theme,{cyc:r.theme.cyc.slice()})});
 var picked=[];
 COLOR_WORDS.forEach(function(pair){if(new RegExp('\\b'+pair[0]+'\\b','i').test(p)&&picked.indexOf(pair[1])===-1)picked.push(pair[1])});
 if(picked.length){
  T.cyc=picked.length>=2?picked:picked.concat(T.cyc.slice(0,3));
  T.bar=picked[0];T.kw=picked[0];
  if(picked[1])T.pr=picked[1];
  if(picked[2])T.str=picked[2];
 }
 var cleanSlug=p.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,18);
 if(cleanSlug&&!/^(clean|minimal)/.test(cleanSlug))T.folder=cleanSlug.split('_')[0]||T.folder;
 T.tag=p.length>26?p.slice(0,26)+'…':p;
 T.promptApplied=true;
 T.rain=!/no rain|tanpa hujan|clean|minimal/i.test(p);
 return T;
}

function slugTab(str,maxLen){
 var s=String(str||'').replace(/\.[^.]+$/,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');
 if(!s)return 'lyric';
 return s.slice(0,maxLen||30).replace(/_+$/,'')||'lyric';
}
function buildTabName(mode,songTitle,fileName,lines,manual){
 if(mode==='manual')return (String(manual||'').trim()||'lyric.ts').slice(0,40);
 if(mode==='lyric2'&&lines&&lines.length){
  var two=lines.slice(0,2).map(function(l){return l.lyric||l.text||''}).join(' ')
   .replace(/["'();{}[\]]/g,' ').trim();
  return slugTab(two,34)+'.ts';
 }
 var base=String(songTitle||'').trim()||String(fileName||'').replace(/\.[^.]+$/,'');
 return slugTab(base,28)+'.ts';
}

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
  return{t0:Math.max(0,t0),t1:Math.max(Math.max(0,t0)+.3,t1),text:text,lyric:text.replace(/^[^"]*"|"[^"]*$/g,'')};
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
 return{name:'Acak #'+hue,bg:'hsl('+hue+',35%,4%)',ed:'hsl('+hue+',32%,7%)',bar:p[0],kw:p[3],fn:p[1],pr:p[1],str:p[2],id:p[0],com:'hsl('+hue+',22%,58%)',pu:'#eef4ff',bloom:.48,cyc:p,pkg:'@resumi/random',tag:'Random Neon',fnName:'neonVibe',folder:'random'};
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
function verifyLines(lines,dur){
 var out=[],prevEnd=0;
 (lines||[]).forEach(function(l){
  var txt=String(l.lyric||l.text||'').trim();
  if(!txt)return;
  var t0=Math.max(prevEnd>.05?prevEnd-.05:0,Math.min(dur-.4,Number(l.t0)||0));
  var t1=Math.max(t0+.35,Math.min(dur-.15,Number(l.t1)||t0+1.4));
  prevEnd=t1;
  out.push({t0:t0,t1:t1,text:l.text,lyric:txt});
 });
 return out;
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
if(typeof document==='undefined'){
 module.exports={parse:parse,beats:beats,pickSegments:pickSegments,alignLinesToOnsets:alignLinesToOnsets,snapLinesToVocal:snapLinesToVocal,verifyLines:verifyLines,applyThemePrompt:applyThemePrompt,buildTabName:buildTabName,encodeWavBase64:encodeWavBase64,fmtTime:fmtTime,parseTime:parseTime,THEMES:THEMES};
 return;
}

var $=function(i){return document.getElementById(i)},form=$('lc-form');if(!form)return;
function say(t,c){$('lc-msg').textContent=t;$('lc-msg').className='tl-m'+(c?' '+c:'')}
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}

var activeThemeKey='neon_disco',customTheme=null,detectedSongTitle='';
var url=null,prevUrl=null,decodedAudio=null,allBeats=[],vocalOnsets=[],segments=[],segStart=0,segEnd=20,segStopTimer=null,lastExtKey='',cachedLines=[],selectedFile=null,isRendering=false;

function setStep(step,state){
 $('lc-pipe').hidden=false;
 var el=$('lc-st-'+step);if(!el)return;
 el.className='lc-step'+(state?' '+state:'');
}
function resetSteps(){
 ['eval','ext','ver','ren'].forEach(function(k){setStep(k,'')});
}
function currentTheme(){
 var base=customTheme||THEMES[activeThemeKey]||THEMES.neon_disco;
 return applyThemePrompt($('lc-theme-prompt').value,base);
}
function syncTabInput(){
 var mode=$('lc-tab-mode').value;
 if(mode==='manual')return;
 $('lc-title').value=buildTabName(mode,detectedSongTitle,selectedFile?selectedFile.name:'',cachedLines,$('lc-title').value);
}
function renderLyricPreview(lines,verified){
 var box=$('lc-lyric-box'),prev=$('lc-lyric-prev');
 if(!lines||!lines.length){box.hidden=true;return}
 $('lc-lyric-title').textContent=(verified?'Lirik terverifikasi':'Lirik diekstrak')+' ('+lines.length+' baris)';
 prev.innerHTML=lines.map(function(l,i){
  var txt=(l.lyric||l.text||'').replace(/[<>&]/g,function(m){return m==='<'?'&lt;':m==='>'?'&gt;':'&amp;'});
  return '<div>'+(i+1)+'. ['+fmtTime(l.t0)+'] '+txt+'</div>';
 }).join('');
 box.hidden=false;
}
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

$('lc-tab-mode').onchange=syncTabInput;
$('lc-theme-prompt').oninput=function(){
 if(/clean|minimal|polos/i.test(this.value)){
  ['lc-jj','lc-disco','lc-orbs','lc-chrom'].forEach(function(id){$(id).checked=false});
 }
};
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
   cachedLines=[];lastExtKey='';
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
 }else{
  segStart=0;segEnd=Math.min(decodedAudio.duration,win);
 }
 $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
 renderBeatChips();
}
$('lc-win-len').onchange=refreshSegments;
['lc-start','lc-end'].forEach(function(id){
 $(id).onchange=function(){
  if(!decodedAudio)return;
  segStart=Math.max(0,Math.min(decodedAudio.duration-1,parseTime($('lc-start').value,segStart)));
  segEnd=Math.max(segStart+2,Math.min(decodedAudio.duration,parseTime($('lc-end').value,segEnd)));
  $('lc-start').value=fmtTime(segStart);$('lc-end').value=fmtTime(segEnd);
  cachedLines=[];lastExtKey='';
  renderBeatChips();
 };
});
$('lc-play-seg').onclick=function(){
 if(!decodedAudio)return;
 var el=getPreviewEl();stopSegPreview();
 el.currentTime=segStart;el.play().catch(function(){});
 segStopTimer=setInterval(function(){if(el.currentTime>=segEnd){el.pause();stopSegPreview()}},120);
};
$('lc-reextract').onclick=async function(){
 if(!decodedAudio||isRendering)return;
 cachedLines=[];lastExtKey='';
 try{
  await extractAndVerify(segStart,segEnd);
  say('Lirik diperbarui ('+cachedLines.length+' baris).','okk');
 }catch(e){
  setStep('ext','err');
  say(e.message||'Gagal ekstrak ulang lirik.','err');
 }
};

async function extractAndVerify(s0,s1){
 if(s1-s0>60)throw new Error('Durasi potongan maksimal 60 detik.');
 setStep('ext','active');
 say('Ekstrak lirik '+fmtTime(s0)+'–'+fmtTime(s1)+'…');
 var audioBase64=encodeWavBase64(decodedAudio,s0,s1,16000);
 var res=await fetch('/.netlify/functions/lirik-transcribe',{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({
   audioBase64:audioBase64,
   mimeType:'audio/wav',
   duration:s1-s0,
   themePrompt:$('lc-theme-prompt').value.trim(),
   songName:selectedFile?selectedFile.name:''
  })
 });
 var data=await res.json().catch(function(){return{}});
 if(!res.ok||!data.success){
  var hint=res.status===404?'Function lirik-transcribe belum ter-deploy.':res.status===503?'GEMINI_API_KEY belum diset di Netlify.':(res.status===502||res.status===504)?'Server transkripsi timeout. Coba potongan 15–20 detik.':'';
  throw new Error(data.message||hint||'Gagal ekstrak lirik dari audio (HTTP '+res.status+').');
 }
 setStep('ext','done');
 setStep('ver','active');
 say('Memastikan lirik sesuai vokal…');
 if(data.songTitle)detectedSongTitle=data.songTitle;
 var subV=vocalOnsets.filter(function(b){return b[0]>=s0&&b[0]<=s1}).map(function(b){return[b[0]-s0,b[1]]});
 var snapped=snapLinesToVocal(data.lines||[],subV);
 if(!snapped.length){
  say('Vokal tidak terdeteksi pada klip ini. Pakai baris beat drop default.');
  cachedLines=parse('0.2-3.0 | // instrumental beat drop\n3.2-6.5 | const vibe = beat.sync(true);\n6.8-10.2 | return drop.ignite();',s1-s0);
 }else{
  var PAT=['i.wokeUp("','mood.set("','const vibe = "','lyric.emit("','everybody.sing("','return play("'];
  var SUF=['");','");','";','");','");','");'];
  var mapped=snapped.map(function(l,idx){
   var raw=(l.code||l.text||'').trim();
   var quoted=/^const\s+vibe\s*=\s*"([^"]+)"/.exec(raw);
   if(quoted&&idx%3!==2)raw=PAT[idx%PAT.length]+quoted[1].replace(/"/g,'\\"')+SUF[idx%SUF.length];
   else if(!/[;(){}]|\/\//.test(raw))raw=PAT[idx%PAT.length]+raw.replace(/"/g,'\\"')+SUF[idx%SUF.length];
   return{t0:Math.max(0,l.t0),t1:Math.max(Math.max(0,l.t0)+.35,l.t1),text:raw,lyric:l.text||''};
  });
  cachedLines=verifyLines(mapped,s1-s0);
 }
 lastExtKey=s0.toFixed(1)+'-'+s1.toFixed(1);
 syncTabInput();
 renderLyricPreview(cachedLines,data.verified);
 setStep('ver','done');
 return cachedLines;
}

function handleFile(f){
 if(!f)return;
 selectedFile=f;cachedLines=[];lastExtKey='';detectedSongTitle='';
 $('lc-dn').textContent=f.name;
 $('lc-ds').textContent=(f.size/1048576).toFixed(1)+' MB · '+(f.type||'audio/video');
 syncTabInput();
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
 stopSegPreview();resetSteps();
 if(f.size>40*1048576){say('File maksimal 40 MB.','err');return}
 if(prevUrl)URL.revokeObjectURL(prevUrl);
 prevUrl=URL.createObjectURL(f);
 var isVid=/^video\//.test(f.type)||/\.mp4$/i.test(f.name);
 var v=$('lc-prev-vid'),a=$('lc-prev-aud');
 v.hidden=!isVid;a.hidden=isVid;
 if(isVid){v.src=prevUrl;a.removeAttribute('src')}else{a.src=prevUrl;v.removeAttribute('src')}
 $('lc-prev-wrap').hidden=false;
 $('lc-audio-meta').textContent='Evaluasi beat & vokal…';
 $('lc-beat-list').innerHTML='';$('lc-lyric-box').hidden=true;lastExtKey='';cachedLines=[];
 setStep('eval','active');
 var ac=null;
 try{
  var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();
  decodedAudio=await ac.decodeAudioData(await f.arrayBuffer());
  var dur=decodedAudio.duration,sr=8000,len=Math.ceil(dur*sr);
  var offB=new OfflineAudioContext(1,len,sr),sB=offB.createBufferSource(),lp=offB.createBiquadFilter(),hp=offB.createBiquadFilter();
  sB.buffer=decodedAudio;hp.type='highpass';hp.frequency.value=25;lp.type='lowpass';lp.frequency.value=160;
  sB.connect(hp);hp.connect(lp);lp.connect(offB.destination);sB.start();
  allBeats=beats((await offB.startRendering()).getChannelData(0),sr);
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
  setStep('eval','done');
  $('lc-audio-meta').textContent='Durasi '+fmtTime(dur)+' · '+allBeats.length+' beat · '+vocalOnsets.length+' titik vokal';
  if($('lc-autorun').checked){
   await runRenderPipeline(true);
  }else{
   await extractAndVerify(segStart,segEnd);
   say('Evaluasi & lirik siap. Klik Buat Video untuk render.','okk');
  }
 }catch(e){
  decodedAudio=null;setStep('eval','err');
  $('lc-audio-meta').textContent='File gagal dianalisis. Coba MP3, WAV, atau MP4 lain.';
  say(e.message||'Audio tidak bisa dibaca.','err');
 }finally{if(ac)ac.close().catch(function(){})}
});

function color(tok,prev,next,T){return tok.indexOf('//')===0?T.com:/^["']/.test(tok)?T.str:KW.test(tok)?T.kw:/^[A-Za-z_]/.test(tok)?(next==='('?T.fn:prev==='.'?T.pr:T.id):T.pu}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawSquiggle(ctx,x,y,w,col){
 ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();
 for(var i=0;i<=w;i+=6)ctx.lineTo(x+i,y+(i%12===0?0:3.5));
 ctx.stroke();ctx.restore();
}

function drawPlate(x,ov,ox,t,lines,T,title,dur,opts){
 var W=1400,H=1600,i,active=0,cur={x:220,y:320};
 for(i=0;i<lines.length;i++)if(t>=lines[i].t0)active=i;
 var scroll=Math.max(0,(active-7)*78);
 x.fillStyle='#05060a';x.fillRect(0,0,W,H);
 x.fillStyle=T.ed;x.globalAlpha=.46;x.fillRect(78,86,W-78,H-142);x.globalAlpha=1;
 ox.clearRect(0,0,W,H);
 // Sidebar
 x.fillStyle='#090b12';x.fillRect(0,86,78,H-142);
 x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=1;x.beginPath();x.moveTo(78,86);x.lineTo(78,H-56);x.stroke();
 x.lineWidth=2.2;
 [132,202,272,342].forEach(function(yy,k){
  x.strokeStyle=k===0?T.pr:'rgba(255,255,255,.30)';
  if(k===0)x.strokeRect(24,yy,28,32);
  else if(k===1){x.beginPath();x.arc(36,yy+14,11,0,6.28);x.stroke();x.beginPath();x.moveTo(45,yy+22);x.lineTo(54,yy+32);x.stroke()}
  else if(k===2){x.strokeRect(24,yy,13,13);x.strokeRect(39,yy+16,13,13)}
  else x.strokeRect(24,yy,28,24);
 });
 // Chrome header + 2 tabs + breadcrumb
 x.fillStyle='#0b0e16';x.fillRect(0,0,W,86);
 ['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,idx){x.fillStyle=c;x.beginPath();x.arc(38+idx*26,43,7.5,0,6.28);x.fill()});
 x.textBaseline='top';x.font='bold 22px monospace';
 var tabW=Math.min(370,Math.max(220,x.measureText('TS  '+title).width+56));
 x.fillStyle=T.ed;x.fillRect(128,12,tabW,74);
 x.fillStyle=T.bar;x.fillRect(128,82,tabW,4);
 x.fillStyle=T.pu;x.fillText('TS  '+title.slice(0,26),146,34);
 x.fillStyle='rgba(255,255,255,.35)';x.font='20px monospace';
 x.fillText('TSX  stage_fx.tsx',128+tabW+26,35);
 x.font='19px monospace';x.fillStyle=T.com;
 x.fillText('src › '+(T.folder||'lyrics')+' › '+title+'  — Visual Studio Code',108,104);
 // Status bar
 x.fillStyle=T.bar;x.fillRect(0,H-56,W,56);x.font='bold 22px monospace';x.fillStyle='#fff';
 x.fillText('main*   TypeScript   UTF-8   Ln '+(active+5)+'   ✓ 200 OK   '+(T.tag||'OLED'),30,H-40);

 var hdr=[
  {n:1,t:'// '+title.replace(/\.ts$/i,'')+' — '+(T.tag||'Auto Lyric Edit'),c:T.com},
  {n:2,t:'import { vibe, rain, neon } from "'+(T.pkg||'@resumi/night')+'";',c:null},
  {n:4,t:'function '+(T.fnName||'playTrack')+'() { // REFF',c:null}
 ];
 x.save();x.beginPath();x.rect(78,136,W-78,1170);x.clip();
 hdr.forEach(function(h,hi){
  var hy=164+hi*60-scroll;
  if(hy<96||hy>1300)return;
  x.globalAlpha=.46;x.font='bold 32px monospace';
  x.fillStyle='#546084';x.fillText(String(h.n),104,hy);
  if(h.c){x.fillStyle=h.c;x.fillText(h.t,182,hy)}
  else{
   var px0=182,ht=h.t.match(/\/\/.*|"[^"]*"|[A-Za-z_]\w*|./g)||[];
   ht.forEach(function(tk,k){x.fillStyle=color(tk,ht[k-1],ht[k+1],T);x.fillText(tk,px0,hy);px0+=x.measureText(tk).width});
  }
 });
 x.globalAlpha=1;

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
  var y=376+n*78-scroll;
  var prog=t<l.t0?0:Math.min(1,(t-l.t0)/Math.max(.25,l.t1-l.t0));
  var shown=t<l.t0?0:Math.ceil(prog*l.text.length),px=196,pos=0;
  var toks=l.text.match(/\/\/.*|"(\\.|[^"\\])*"?|'(\\.|[^'\\])*'?|[A-Za-z_]\w*|./g)||[];
  var isActive=n===active;
  if(isActive){
   var sp=x.createLinearGradient(78,y-12,W,y-12);
   sp.addColorStop(0,'rgba(72,110,200,.26)');sp.addColorStop(1,'rgba(72,110,200,.02)');
   x.fillStyle=sp;x.fillRect(78,y-12,W-78,66);
   var ref=x.createLinearGradient(78,y+44,78,y+66);
   ref.addColorStop(0,'rgba(0,240,255,.10)');ref.addColorStop(1,'transparent');
   x.fillStyle=ref;x.fillRect(78,y+44,W-78,22);
  }
  x.font='bold 40px monospace';
  var size=Math.max(20,Math.min(40,40*1040/Math.max(1,x.measureText(l.text).width)));
  x.font='bold '+size+'px monospace';
  x.fillStyle=isActive?T.pu:'#546084';x.globalAlpha=isActive?1:.44;
  x.fillText(String(n+5),104,y);
  toks.forEach(function(tk,k){
   if(pos>=shown)return;
   var vis=tk.slice(0,shown-pos),w=x.measureText(vis).width,c=color(tk,toks[k-1],toks[k+1],T);
   var isTypingTok=isActive&&pos+tk.length>=shown&&shown<l.text.length&&tk.trim().length>0;
   if(isTypingTok){
    if(opts.pop&&tk.length>1){
     ox.save();rr(ox,px-9,y-7,w+18,size+16,11);
     ox.fillStyle=c;ox.globalAlpha=.22;ox.fill();
     ox.strokeStyle=c;ox.globalAlpha=.9;ox.lineWidth=2.4;ox.stroke();
     for(var pi=0;pi<6;pi++){
      var ph=(t*5.6+pi*1.15+k)%1,oxp=px+w*(pi/5)+Math.sin(t*11+pi*3)*16,oyp=y-ph*34;
      ox.fillStyle=pi%2?'#fff':c;ox.globalAlpha=.92*(1-ph);
      if(pi%2===0){ox.fillRect(oxp-5,oyp-1.2,10,2.4);ox.fillRect(oxp-1.2,oyp-5,2.4,10)}
      else{ox.beginPath();ox.arc(oxp,oyp,2.6*(1-ph)+.8,0,6.28);ox.fill()}
     }
     ox.restore();
     var tokAge=(shown-pos)/Math.max(1,tk.length);
     if(tokAge<.45){
      var f=vis[0],sc=1.55-.55*(tokAge/.45);
      x.save();x.translate(px+9,y+size/2);x.scale(sc,sc);
      x.fillStyle='#fff';x.fillText(f,-9,-size/2);x.restore();
      x.fillStyle=c;x.fillText(vis.slice(1),px+x.measureText(f).width,y);
      px+=w;pos+=tk.length;return;
     }
    }
    if(opts.ide&&vis.length>=2&&k>0){
     showAc=true;acCol=c;
     var startIdx=n%Math.max(1,acPool.length-2);
     acItems=acPool.slice(startIdx,startIdx+3);
     if(!acItems.length)acItems=acPool.slice(0,3);
    }
   }
   x.globalAlpha=isActive?1:.42;
   x.fillStyle=c;x.fillText(vis,px,y);
   if(opts.ide&&isActive&&n%3===2&&/^["']/.test(tk)&&vis.length>4)drawSquiggle(x,px,y+size+3,w,'#ff4d5a');
   px+=w;pos+=tk.length;
  });
  x.globalAlpha=1;
  if(opts.ide&&shown>=l.text.length*.62&&t<dur-2.2){
   var bTxt=BADGES[n%BADGES.length],bCol=n%3===2?'#ffd166':n%3===1?'#00f5a0':'#38bdf8';
   x.font='bold 18px monospace';var bw=x.measureText(bTxt).width+28;
   if(px+18+bw<W-18){
    x.save();rr(x,px+18,y+4,bw,32,9);
    x.fillStyle=bCol;x.globalAlpha=.14;x.fill();
    x.strokeStyle=bCol;x.globalAlpha=.75;x.lineWidth=1.8;x.stroke();
    x.globalAlpha=1;x.fillStyle=bCol;x.fillText(bTxt,px+32,y+11);x.restore();
   }
  }
  if(isActive){cur={x:px,y:y};x.fillStyle=Math.sin(t*14)>-.5?'#fff':T.pr;x.fillRect(px+5,y-5,4.5,size+12)}
 });

 if(t>dur-2.6){
  var cy=376+lines.length*78-scroll;
  x.font='bold 40px monospace';x.fillStyle=T.pu;x.fillText('}',182,cy);
 }
 if(showAc&&opts.ide&&t<dur-2.2){
  var ax=Math.min(1020,Math.max(170,cur.x-24)),ay=Math.min(1120,cur.y+54);
  x.save();rr(x,ax,ay,290,118,12);
  x.fillStyle='rgba(10,14,24,.96)';x.fill();
  x.strokeStyle=acCol;x.lineWidth=2.4;x.stroke();
  x.font='21px monospace';
  acItems.forEach(function(it,idx){
   var yy=ay+14+idx*32;
   if(idx===0){x.fillStyle=acCol;x.globalAlpha=.22;x.fillRect(ax+5,yy-4,280,30);x.globalAlpha=1}
   x.fillStyle=idx===0?'#fff':T.pu;x.fillText('◆ '+it.slice(0,20),ax+16,yy);
  });
  x.restore();
 }
 x.restore();
 x.drawImage(ov,0,0);
 if(opts.term&&t>dur-2.5){
  var outBase=title.replace(/\.ts$/i,'')||'lyric';
  x.fillStyle='rgba(5,7,14,.97)';x.fillRect(78,1304,W-78,240);
  x.fillStyle=T.bar;x.fillRect(78,1304,W-78,3.5);
  x.font='bold 20px monospace';x.fillStyle=T.com;x.fillText('TERMINAL   OUTPUT   PROBLEMS (0)   DEBUG CONSOLE',108,1320);
  x.font='bold 27px monospace';x.fillStyle=T.pu;x.fillText('$ tsc '+title+' && node '+outBase+'.js',108,1370);
  x.fillStyle='#00f5a0';x.fillText('✓ compiled cleanly ['+lines.length+' lines · 0 errors]',108,1422);
  x.fillStyle=T.pr;x.fillText('› status: 200 OK // '+(T.tag||'9:16 vertical export'),108,1476);
 }
 return{line:active,cur:cur};
}

function makeScene(plate,T){
 var r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});r.setSize(720,1280,false);r.setClearColor(T.bg);
 var tex=new THREE.CanvasTexture(plate);tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
 var u={map:{value:tex},chrom:{value:0},dof:{value:0},bloom:{value:T.bloom}};
 var mesh=new THREE.Mesh(new THREE.PlaneGeometry(1400,1600),new THREE.ShaderMaterial({uniforms:u,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D map;uniform float chrom,dof,bloom;varying vec2 v;'+
  'vec3 at(vec2 p){vec2 o=vec2(chrom/1400.,0.);return vec3(texture2D(map,p-o).r,texture2D(map,p).g,texture2D(map,p+o).b);}'+
  'void main(){float b=dof*smoothstep(.15,.48,abs(gl_FragCoord.y/1280.-.5));vec3 c=at(v),g=vec3(0.);'+
  'for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))/1400.;c+=at(v+d*b*10.);g+=max(texture2D(map,v+d*10.).rgb-.24,0.);}'+
  'gl_FragColor=vec4((b>0.?c/9.:at(v))+g/8.*bloom,1.);}'}));
 var group=new THREE.Group(),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,720/1280,10,8000);
 group.add(mesh);scene.add(group);cam.position.z=640/Math.tan(Math.PI/9);
 return{r:r,tex:tex,u:u,mesh:mesh,group:group,draw:function(){tex.needsUpdate=true;r.render(scene,cam)},free:function(){tex.dispose();mesh.geometry.dispose();mesh.material.dispose();r.dispose();r.forceContextLoss()}};
}

function drawDiscoCones(o,t,env,bi,T){
 o.save();o.globalCompositeOperation='lighter';
 [0,1,2].forEach(function(n){
  var c=T.cyc[(Math.max(0,bi)+n)%T.cyc.length];
  var baseX=n===0?90:n===1?630:360;
  var sweep=Math.sin(t*(.85+n*.25)+n*2.1)*(n===2?260:220);
  var grad=o.createLinearGradient(baseX,0,baseX+sweep,1180);
  grad.addColorStop(0,c);grad.addColorStop(1,'transparent');
  o.fillStyle=grad;
  o.globalAlpha=Math.min(.20,.05+.12*env);
  o.beginPath();
  o.moveTo(baseX-30,-10);o.lineTo(baseX+30,-10);
  o.lineTo(baseX+sweep+160,1290);o.lineTo(baseX+sweep-160,1290);
  o.closePath();o.fill();
 });
 [0,1].forEach(function(n){
  var rc=T.cyc[(Math.max(0,bi)+n)%T.cyc.length];
  var gx=n?650:70,gy=160+Math.sin(t*.7+n*2)*95;
  var gr=o.createRadialGradient(gx,gy,0,gx,gy,520);
  gr.addColorStop(0,rc);gr.addColorStop(1,'transparent');
  o.globalAlpha=Math.min(.22,.06+.13*env);
  o.fillStyle=gr;o.fillRect(0,0,720,1280);
 });
 if(T.rain!==false){
  for(var ri=0;ri<30;ri++){
   var col=T.cyc[ri%T.cyc.length],rx=(ri*97+31)%720;
   var ry=((ri*193)+t*(260+(ri%5)*58))%1360-60,rl=18+(ri%4)*12;
   o.globalAlpha=.28+(ri%3)*.12;o.fillStyle=col;o.fillRect(rx,ry,2.4,rl);
  }
 }
 if(env>.58){o.fillStyle=T.cyc[Math.max(0,bi)%T.cyc.length];o.globalAlpha=(env-.58)*.13;o.fillRect(0,0,720,1280)}
 o.restore();
}

async function runRenderPipeline(fromAuto){
 if(isRendering)return;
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
 isRendering=true;btn.disabled=true;bar.hidden=false;bar.style.setProperty('--w','8%');
 try{
  if(!cachedLines.length||lastExtKey!==segKey){
   await extractAndVerify(s0,s1);
  }
  syncTabInput();
  var T=currentTheme(),title=$('lc-title').value.trim()||'lyric.ts',lines=cachedLines;
  var opts={jj:$('lc-jj').checked,disco:$('lc-disco').checked,orbs:$('lc-orbs').checked,chrom:$('lc-chrom').checked,dof:$('lc-dof').checked,pop:$('lc-pop').checked,ide:$('lc-ide').checked,term:$('lc-term').checked};
  var fps=+$('lc-fps').value||30;
  var bps=fps>=90?12e6:fps>=60?9e6:6e6;
  setStep('ren','active');
  var ac=new AC(),scene,rec,stream,timer=null,rafId=0;
  var hidden=function(){if(document.hidden&&rec&&rec.state==='recording'){rec.failed=true;rec.stop()}};
  await ac.resume().catch(function(){});$('lc-res').hidden=true;bar.style.setProperty('--w','2%');
  try{
   var plate=mk(1400,1600),px=plate.getContext('2d'),ov=mk(1400,1600),ox=ov.getContext('2d'),out=mk(720,1280),o=out.getContext('2d');
   scene=makeScene(plate,T);
   stream=out.captureStream(fps);var dest=ac.createMediaStreamDestination(),src=ac.createBufferSource();
   src.buffer=decodedAudio;src.connect(dest);var atr=dest.stream.getAudioTracks()[0];if(atr)stream.addTrack(atr);
   var type=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm;codecs=vp8','video/webm'].find(function(m){return MediaRecorder.isTypeSupported(m)});
   var recOpts={videoBitsPerSecond:bps};if(type)recOpts.mimeType=type;
   rec=new MediaRecorder(stream,recOpts);var parts=[];
   rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
   var done=new Promise(function(ok,no){rec.onstop=ok;rec.onerror=function(){no(new Error('Perekaman gagal.'))}});
   var cam={x:300,y:260,z:1.45,ry:.25,rz:-.08},start=ac.currentTime+.1,perfStart=performance.now()+100,frames=0,bi=-1;
   var frameMs=1000/fps;
   function scheduleNext(){
    if(rec.state!=='recording')return;
    if(fps>=75){timer=setTimeout(frame,Math.max(4,frameMs-2))}
    else{rafId=requestAnimationFrame(frame)}
   }
   function frame(){
    if(rec.state!=='recording')return;
    var t=Math.max(0,ac.currentTime-start,(performance.now()-perfStart)/1000);frames++;
    if(t>=dur){rec.stop();return}
    while(segBeats[bi+1]&&segBeats[bi+1][0]<=t)bi++;
    var env=bi<0?0:segBeats[bi][1]*Math.exp(-(t-segBeats[bi][0])/.14);
    var info=drawPlate(px,ov,ox,t,lines,T,title,dur,opts);
    var pull=opts.term?Math.min(1,Math.max(0,(t-(dur-2.4))/1.6)):0;
    var side=info.line%2?-1:1,m=1-pull,k=fps>=60?.075:.11;
    var fitZ=.50;
    var to={x:Math.max(340,Math.min(890,info.cur.x-130))*m+700*pull,y:(info.cur.y+24)*m+800*pull,z:1.62*m+fitZ*pull,ry:side*.25*m,rz:side*-.075*m};
    for(var p in cam)cam[p]+=(to[p]-cam[p])*k;
    var z=cam.z+(opts.jj?.18*env*m:0);
    scene.group.scale.set(z,z,z);
    scene.group.rotation.set(-.13*m,cam.ry,cam.rz+(opts.jj?(bi%2?-1:1)*.048*env*m:0));
    scene.group.position.set(opts.jj?Math.sin(t*92)*11*env*m:0,opts.jj?Math.cos(t*76)*7*env*m:0,0);
    scene.mesh.position.set(700-cam.x,cam.y-800,0);
    scene.u.chrom.value=opts.chrom?4.5*env*m:0;scene.u.dof.value=opts.dof?m:0;scene.draw();
    o.globalCompositeOperation='source-over';o.drawImage(scene.r.domElement,0,0,720,1280);
    if(opts.disco)drawDiscoCones(o,t,env,bi,T);
    if(opts.orbs){
     o.globalCompositeOperation='lighter';
     for(var oi=0;oi<5;oi++){
      var oc=T.cyc[(Math.max(0,bi)+oi)%T.cyc.length];
      var oxb=(oi*180+Math.sin(t*.45+oi*1.6)*140+720)%720;
      var oyb=(oi*290+t*28*(oi%2?1:-1)+12800)%1280;
      var rad=48+oi*14+env*45,og=o.createRadialGradient(oxb,oyb,0,oxb,oyb,rad);
      og.addColorStop(0,oc);og.addColorStop(1,'transparent');
      o.globalAlpha=.09+.11*env;o.fillStyle=og;o.beginPath();o.arc(oxb,oyb,rad,0,6.28);o.fill();
     }
     o.globalAlpha=1;
    }
    var pct=Math.round(t/dur*100);bar.style.setProperty('--w',pct+'%');bar.setAttribute('aria-valuenow',pct);
    scheduleNext();
   }
   document.addEventListener('visibilitychange',hidden);
   rec.start(1000);src.start(start,s0,dur);
   say((fromAuto?'Auto eksekusi: ':'')+'Merekam '+fmtTime(s0)+'–'+fmtTime(s1)+' @ '+fps+' fps. Biarkan layar terbuka…');
   frame();
   await done;
   if(rec.failed)throw new Error('Render batal karena halaman ditinggalkan. Coba lagi tanpa pindah aplikasi.');
   var outType=rec.mimeType||type||'video/webm';
   var blob=new Blob(parts,{type:outType.split(';')[0]});
   if(!parts.length||blob.size<10240)throw new Error('Hasil rekaman kosong ('+Math.round(blob.size/1024)+' KB, '+frames+' frame). Coba ulangi di Chrome terbaru.');
   if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);
   $('lc-video').src=url;var a=$('lc-dl');a.href=url;a.download='lirik-coding-'+slugTab(title,20)+'-'+fps+'fps'+(outType.indexOf('mp4')>=0?'.mp4':'.webm');
   $('lc-res').hidden=false;setStep('ren','done');
   say('Video siap · '+fmtTime(dur)+' · '+fps+' fps · '+(blob.size/1048576).toFixed(1)+' MB','okk');
   window.zpNotification&&window.zpNotification('Lirik Coding','Video siap di-download.','success');
  }finally{
   if(timer)clearTimeout(timer);if(rafId)cancelAnimationFrame(rafId);
   document.removeEventListener('visibilitychange',hidden);
   if(stream)stream.getTracks().forEach(function(x){x.stop()});
   if(scene)scene.free();ac.close().catch(function(){});
  }
 }catch(e){
  setStep(cachedLines.length?'ren':'ext','err');
  bar.hidden=true;say(e.message||'Render gagal.','err');
 }finally{
  isRendering=false;btn.disabled=false;
 }
}

form.addEventListener('submit',function(ev){ev.preventDefault();runRenderPipeline(false)});
})();
