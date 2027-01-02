/* Satu sistem download untuk semua tool.
   File lokal (blob) langsung diunduh; file dari server lain lewat /media (edge function). */
(function(){
var HOSTS=['tiktokcdn.com','tiktokcdn-us.com','tiktokcdn-eu.com','tiktokv.com','cdninstagram.com','fbcdn.net','twimg.com','googlevideo.com','rfweb2apk.rfdevv.com'],proxy=false;
window.zpProxyReady=fetch('/media',{cache:'no-store'}).then(function(r){proxy=r.status===403}).catch(function(){});
window.zpDownloadLink=function(a,url,name){var u;try{u=new URL(url,location.href)}catch(_){return}var ok=HOSTS.some(function(h){return u.hostname===h||u.hostname.endsWith('.'+h)});
 a.removeAttribute('target');a.rel='noopener noreferrer';a.download=name;
 if(u.protocol==='blob:')a.href=url;
 else if(proxy&&ok)a.href='/media?'+new URLSearchParams({url:u.href,name:name});
 else{a.href=u.href;a.target='_blank';a.removeAttribute('download')}};
})();

// Resumi Tools — tools workspace application.

function _isEN(){return (window.rtLang?window.rtLang.get():document.documentElement.dataset.lang||'en')==='en'}
function _tr(s){return window.rtLang?window.rtLang.t(s):s}

(function(){
var $=function(i){return document.getElementById(i)},root=document.documentElement;

/* portofolio: isi url dan handle di sini */
var LINKS=[
 {n:'Telegram',i:'data:image/jpeg;base64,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',b:'TG',c:'#229fd9',h:'t.me/n•••••••z',u:'https://t.me/nierzhenz'},
];
$('plist').innerHTML=LINKS.map(function(l){var on=l.u,t=on?'a':'div';
 return '<'+t+' class="pc'+(on?'':' off')+'"'+(on?' href="'+l.u+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+l.n+'"':'')+'><span class="bd" style="background:'+l.c+'">'+(l.i?'<img src="'+l.i+'" alt="" width="46" height="46">':l.b)+'</span><span><b>'+l.n+'</b><span class="sub">'+(on?l.h:'Link not added yet')+'</span></span><span class="st'+(on?' on':'')+'">'+(on?'Open':'Soon')+'</span></'+t+'>'}).join('');

/* route + transition: Directional Slide */
var routeCurrent=null,routeBusy=false;
function runMenuEffect(page,link){if(page){page.classList.remove('menu-soft-fade');void page.offsetWidth;page.classList.add('menu-soft-fade');setTimeout(function(){page.classList.remove('menu-soft-fade')},380)}}
function route(){
 var h=location.hash,k={'#tools':'tools','#profile':'profile'},v=k[h]||'home',ord=['home','tools','profile'];
 var next=$('v-'+v),old=routeCurrent?$('v-'+routeCurrent):null,dir=routeCurrent?ord.indexOf(v)-ord.indexOf(routeCurrent):1;
 if(old===next)return
 if(old && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   old.hidden=false;next.hidden=false;
   try{var outX=dir>0?-42:42,inX=dir>0?42:-42;old.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+outX+'px)'}],{duration:240,easing:'cubic-bezier(.4,0,1,1)'});next.animate([{opacity:0,transform:'translateX('+inX+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});}catch(e){}
   setTimeout(function(){old.hidden=true},450);
 }else{if(old)old.hidden=true;next.hidden=false}
 routeCurrent=v;
 ord.forEach(function(k){if(!old&&k!==v)$('v-'+k).hidden=true});
 [].forEach.call(document.querySelectorAll('#bn a'),function(a){if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('bnp').style.transform='translateX('+ord.indexOf(v)*100+'%)';
 var activeLink=document.querySelector('#bn a[data-v=\"'+v+'\"]');runMenuEffect(next,activeLink);
 scrollTo(0,0);
}
addEventListener('hashchange',route);route();
})();

(function(){
var $=function(i){return document.getElementById(i)},root=document.documentElement,
still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('zp-reduced-motion');

/* progres scroll */
var sp=$('sp');
function prog(){var h=root.scrollHeight-innerHeight;sp.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);addEventListener('hashchange',function(){setTimeout(prog,60)});prog();

/* cahaya mengikuti kursor */
var au=$('aura'),ax=0,ay=0,tx=0,ty=0,run=false;
function lp(){ax+=(tx-ax)*.12;ay+=(ty-ay)*.12;au.style.transform='translate3d('+ax+'px,'+ay+'px,0)';
 if(Math.abs(tx-ax)+Math.abs(ty-ay)>.5)requestAnimationFrame(lp);else run=false}
var orb=document.querySelector('.orb');
addEventListener('pointermove',function(e){if(e.pointerType==='touch'||still||root.classList.contains('zp-reduced-motion'))return;
 tx=e.clientX;ty=e.clientY;au.classList.add('on');if(!run){run=true;requestAnimationFrame(lp)}
 if(orb)orb.style.translate=((e.clientX/innerWidth-.5)*28)+'px '+((e.clientY/innerHeight-.5)*28)+'px'});

/* kartu miring 3D + glow */
document.querySelectorAll('.feat .card,.pc').forEach(function(el){
 el.classList.add('tilt');
 el.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||still)return;
  var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,
  rx=(.5-py)*10,ry=(px-.5)*10;
  el.style.rotate=rx+' '+ry+' 0 '+Math.hypot(rx,ry)+'deg';
  el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});
 el.addEventListener('pointerleave',function(){el.style.rotate='0 0 0 0deg'})});

/* tombol: ripple + magnetik */
document.querySelectorAll('.btn').forEach(function(b){
 b.addEventListener('pointerdown',function(e){if(still)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');
  s.className='rp';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  b.appendChild(s);setTimeout(function(){s.remove()},700)});
 b.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||still)return;var r=b.getBoundingClientRect();
  b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.12)+'px');b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.2)+'px')});
 b.addEventListener('pointerleave',function(){b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px')})});

/* toast + percikan saat salin */
var tt=$('toast');
function toast(m){tt.textContent=m;tt.classList.add('show');clearTimeout(tt._h);tt._h=setTimeout(function(){tt.classList.remove('show')},1700)}
function burst(b){if(still)return;var r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cols=['#5ac2f2','#2d9fd4','#229ed8','#62cdff','#ffffff'];
 for(var i=0;i<14;i++){var p=document.createElement('i'),a=Math.PI*2*i/14+Math.random()*.4,d=50+Math.random()*55;
  p.className='bp';p.style.left=cx+'px';p.style.top=cy+'px';p.style.background=cols[i%5];document.body.appendChild(p);
  p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) scale(0)',opacity:0}],
   {duration:650+Math.random()*250,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=(function(q){return function(){q.remove()}})(p)}}
/* muncul saat di-scroll */
if('IntersectionObserver' in window&&!still){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
 document.querySelectorAll('.sec details,.mq').forEach(function(x,i){x.classList.add('rv');x.style.transitionDelay=(i%3*90)+'ms';io.observe(x)})}


})();

(function(){
var $=function(i){return document.getElementById(i)},still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('zp-reduced-motion');

/* Welcome screen: homepage opens only after the user taps Open. */
var it=$('intro'),open=$('welcome-open'),seen=false;
try{seen=sessionStorage.getItem('np-intro')==='1'}catch(e){}
if(it){if(still||seen){it.remove();document.documentElement.classList.remove('wi')}else if(open){open.addEventListener('click',function(){if(it.classList.contains('opening'))return;it.classList.add('opening');it.setAttribute('aria-hidden','true');try{sessionStorage.setItem('np-intro','1')}catch(e){}document.documentElement.classList.remove('wi');setTimeout(function(){it.remove();var h=$('v-home')&&$('v-home').querySelector('h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},720)})}}

/* teks ketik berganti */
var tw=$('twt'),W=(window.rtLang?window.rtLang.typewriter():['All-in-one digital tools','HD Photo, AM Prem, Web2Apk, and Subdomain','Simple, right from your browser','One page, many features']),wi=0,ci=0,del=false;document.addEventListener('rt-lang-change',function(){if(window.rtLang){W=window.rtLang.typewriter();wi=0;ci=0;del=false;if(tw)tw.textContent=''}});
function type(){var w=W[wi];tw.textContent=w.slice(0,ci);
 if(!del&&ci<w.length){ci++;setTimeout(type,70)}
 else if(!del){del=true;setTimeout(type,1700)}
 else if(ci>0){ci--;setTimeout(type,32)}
 else{del=false;wi=(wi+1)%W.length;setTimeout(type,350)}}
if(tw){if(still)tw.textContent=W[0];else setTimeout(type,still?0:900)}

/* jejak bintang di kursor */
var last=0,cols=['#1a8dc2','#1484b8','#4dc7ff'];
addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||still||document.documentElement.classList.contains('zp-reduced-motion'))return;
 var n=performance.now();if(n-last<45)return;last=n;
 var p=document.createElement('i');p.className='tr';p.textContent='●';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';
 p.style.color=cols[Math.floor(Math.random()*3)];p.style.fontSize=(5+Math.random()*7)+'px';document.body.appendChild(p);
 var dx=(Math.random()-.5)*36,dy=14+Math.random()*26;
 p.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:.95},{transform:'translate('+dx+'px,'+dy+'px) scale(0) rotate(120deg)',opacity:0}],
  {duration:750+Math.random()*350,easing:'ease-out'}).onfinish=function(){p.remove()}});

/* Dead .tab handler removed (replaced by #tsub / #ttabs controller). */
})();

(function(){
var $=function(i){return document.getElementById(i)};
var MAXPX=/iP(hone|ad|od)/.test(navigator.userAgent)?16e6:25e6,MAXMB=15;
var scale='4',file=null,dims=null,busy=false,R=null;
var msg=$('tl-msg'),go=$('tl-go'),bar=$('tl-bar'),res=$('tl-res'),dz=$('tl-dz'),fi=$('tl-file'),sh=$('tl-sh');
function say(t,cls){msg.className='tl-m'+(cls?' '+cls:'');msg.textContent=t}
function yieldUI(){return new Promise(function(r){setTimeout(r,0)})}
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function fmt(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function num(n){return n.toLocaleString(_isEN()?'en-US':'id-ID')}
function prog(p){bar.style.setProperty('--w',p+'%')}

/* skala + perkiraan */
var sbs=[].slice.call($('tl-sg').querySelectorAll('button'));
sbs.forEach(function(b){b.onclick=function(){scale=b.dataset.s;sbs.forEach(function(x){x.setAttribute('aria-checked',x===b)});est()}});
function eff(w,h,s){return Math.min(s,Math.sqrt(MAXPX/(w*h)))}
function est(){var e=$('tl-est');if(!dims){e.textContent='';return}
 var s=+scale,f=eff(dims.w,dims.h,s);
 if(f<1.05){e.textContent='Foto ini sudah terlalu besar untuk diperbesar di browser ini.';return}
 e.textContent='Perkiraan hasil: '+num(Math.round(dims.w*f))+' × '+num(Math.round(dims.h*f))+' px'+(f<s-.01?' (skala disesuaikan ke '+f.toFixed(1)+'× karena batas memori browser)':'')}
sh.addEventListener('input',function(){$('tl-shv').textContent=sh.value});

/* pilih foto */
async function setFile(f){if(!f)return;
 if(!/^image\//.test(f.type)){say('File harus berupa gambar (JPG, PNG, atau WEBP).','err');return}
 if(f.size>MAXMB*1048576){say('Ukuran file maksimal '+MAXMB+' MB. File ini '+fmt(f.size)+'.','err');return}
 var bm;try{bm=await createImageBitmap(f)}catch(e){say('Format foto ini tidak bisa dibaca browser. Coba JPG, PNG, atau WEBP.','err');return}
 var k=Math.min(1,192/Math.max(bm.width,bm.height)),t=mk(Math.max(1,Math.round(bm.width*k)),Math.max(1,Math.round(bm.height*k)));
 t.getContext('2d').drawImage(bm,0,0,t.width,t.height);dims={w:bm.width,h:bm.height};bm.close&&bm.close();
 file=f;var th=$('tl-th');th.src=t.toDataURL('image/jpeg',.8);th.hidden=false;var meta=$('image-file-meta');if(meta){meta.hidden=false;$('image-meta-name').textContent=f.name;$('image-meta-dimensions').textContent=num(dims.w)+' × '+num(dims.h)+' px';$('image-meta-size').textContent=fmt(f.size);$('image-meta-format').textContent=(f.type||'image').replace('image/','').toUpperCase()}window.zpNotification&&window.zpNotification(_tr('Photo added'),_tr('File is ready to process in Image Workspace.'),'info');
 $('tl-dn').textContent=f.name;$('tl-ds').textContent=num(dims.w)+' × '+num(dims.h)+' px · '+fmt(f.size)+' · ketuk untuk ganti';
 dz.classList.add('has');res.hidden=true;say('');est()}
fi.onchange=function(){setFile(fi.files[0]);fi.value=''};
dz.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fi.click()}});
['dragenter','dragover'].forEach(function(t){dz.addEventListener(t,function(e){e.preventDefault();dz.classList.add('on')})});
['dragleave','drop'].forEach(function(t){dz.addEventListener(t,function(e){e.preventDefault();dz.classList.remove('on')})});
dz.addEventListener('drop',function(e){setFile(e.dataTransfer.files[0])});
document.addEventListener('paste',function(e){if($('v-tools').hidden||$('tp-hd').hidden)return;
 var f=[].slice.call((e.clipboardData&&e.clipboardData.files)||[]).filter(function(x){return /^image\//.test(x.type)})[0];if(f)setFile(f)});

/* ---- mesin HD ---- */
async function smartBlur(d,W,H){var src=new Uint8ClampedArray(d);
 for(var y=0;y<H;y++){var ya=Math.max(0,y-1),yb=Math.min(H-1,y+1);
  for(var x=0;x<W;x++){var xa=Math.max(0,x-1),xb=Math.min(W-1,x+1),i=(y*W+x)*4,r0=src[i],g0=src[i+1],b0=src[i+2],sr=r0,sg=g0,sb=b0,sw=1;
   for(var yy=ya;yy<=yb;yy++)for(var xx=xa;xx<=xb;xx++){if(xx===x&&yy===y)continue;var j=(yy*W+xx)*4,dr=src[j]-r0,dg=src[j+1]-g0,db=src[j+2]-b0,
    dd=(dr<0?-dr:dr)+(dg<0?-dg:dg)+(db<0?-db:db),w=1/(1+dd*dd/900);sr+=src[j]*w;sg+=src[j+1]*w;sb+=src[j+2]*w;sw+=w}
   d[i]=sr/sw;d[i+1]=sg/sw;d[i+2]=sb/sw}
  if(y%96===95)await yieldUI()}}
function blurH(s,t,W,H,r){var div=2*r+1;for(var y=0;y<H;y++){var o=y*W,sum=s[o]*r;for(var k=0;k<=r;k++)sum+=s[o+Math.min(k,W-1)];
 for(var x=0;x<W;x++){t[o+x]=(sum+(div>>1))/div;sum+=s[o+Math.min(x+r+1,W-1)]-s[o+Math.max(x-r,0)]}}}
function blurV(s,t,W,H,r){var div=2*r+1,sm=new Int32Array(W),x,y;
 for(x=0;x<W;x++){var v=s[x]*r;for(var k=0;k<=r;k++)v+=s[Math.min(k,H-1)*W+x];sm[x]=v}
 for(y=0;y<H;y++){var o=y*W,a=Math.min(y+r+1,H-1)*W,b=Math.max(y-r,0)*W;
  for(x=0;x<W;x++){t[o+x]=(sm[x]+(div>>1))/div;sm[x]+=s[a+x]-s[b+x]}}}
async function unsharp(d,W,H,r,amt){var n=W*H,Y=new Uint8Array(n),B=new Uint8Array(n),T=new Uint8Array(n),i;
 for(i=0;i<n;i++){var p=i*4;Y[i]=.299*d[p]+.587*d[p+1]+.114*d[p+2]}
 blurH(Y,T,W,H,r);await yieldUI();blurV(T,B,W,H,r);await yieldUI();
 blurH(B,T,W,H,r);await yieldUI();blurV(T,B,W,H,r);await yieldUI();
 blurH(B,T,W,H,r);await yieldUI();blurV(T,B,W,H,r);await yieldUI();
 for(i=0;i<n;i++){var df=Y[i]-B[i],a=df<0?-df:df;if(a<3)df*=a/3;df*=amt;var q=i*4;
  d[q]+=df;d[q+1]+=df;d[q+2]+=df}}

async function enhance(bm,sc,sharp,dn){
 var w0=bm.width,h0=bm.height,s=eff(w0,h0,sc);
 if(s<1.05)throw new Error('Foto ini sudah terlalu besar untuk diperbesar di browser ini.');
 var W=Math.round(w0*s),H=Math.round(h0*s),c0=mk(w0,h0),x0=c0.getContext('2d',{willReadFrequently:true});
 x0.drawImage(bm,0,0);
 if(dn){say(_tr('Reducing noise…'));prog(10);await yieldUI();var id=x0.getImageData(0,0,w0,h0);await smartBlur(id.data,w0,h0);x0.putImageData(id,0,0)}
 say(_tr('Upscaling photo…'));prog(35);await yieldUI();
 var cur=c0,cw=w0,ch=h0;
 while(cw<W||ch<H){var nw=Math.min(W,cw*2),nh=Math.min(H,ch*2),n=mk(nw,nh),nx=n.getContext('2d');
  nx.imageSmoothingEnabled=true;nx.imageSmoothingQuality='high';nx.drawImage(cur,0,0,cw,ch,0,0,nw,nh);cur=n;cw=nw;ch=nh;await yieldUI()}
 if(sharp>0){say(_tr('Sharpening details…'));prog(65);await yieldUI();
  var cx=cur.getContext('2d',{willReadFrequently:true}),d=cx.getImageData(0,0,W,H);
  await unsharp(d.data,W,H,Math.max(1,Math.round(s*.9)),sharp/100*1.7);cx.putImageData(d,0,0)}
 return{canvas:cur,W:W,H:H,s:s}}

async function run(){
 if(busy)return;
 if(!file){say('Pilih foto dulu dari galeri atau file manager.','err');dz.focus();return}
 busy=true;go.disabled=true;go.classList.add('busy');go.textContent=_tr('Processing');res.hidden=true;bar.hidden=false;prog(3);say(_tr('Reading photo…'));
 var t0=performance.now();
 try{
  var bm;try{bm=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){bm=await createImageBitmap(file)}
  var o=await enhance(bm,+scale,+sh.value,$('tl-dnz').checked);
  prog(95);say(_tr('Preparing result…'));await yieldUI();
  var bf=$('tl-before'),k=Math.min(1,1600/Math.max(bm.width,bm.height));bf.width=Math.round(bm.width*k);bf.height=Math.round(bm.height*k);
  bf.getContext('2d').drawImage(bm,0,0,bf.width,bf.height);
  var old=$('tl-after');o.canvas.id='tl-after';o.canvas.setAttribute('aria-label','Foto hasil HD');old.replaceWith(o.canvas);
  bm.close&&bm.close();R={c:o.canvas,s:o.s};
  $('tl-range').value=50;$('tl-cmp').style.setProperty('--p','50%');
  $('tl-info').textContent=num(dims.w)+' × '+num(dims.h)+'  →  '+num(o.W)+' × '+num(o.H)+' px · '+o.s.toFixed(1)+'× · '+((performance.now()-t0)/1000).toFixed(1)+(_isEN()?' sec':' detik');
  await setLink();prog(100);res.hidden=false;say(_tr('Done. Drag the slider to compare.'),'okk');window.zpNotification&&window.zpNotification(_tr('HD Photo done'),_tr('Photo has been processed and is ready to download.'),'success');window.revealCmp&&window.revealCmp();
  res.scrollIntoView({behavior:'smooth',block:'nearest'});
 }catch(e){R=null;var m=e&&e.message||'';
  var message=/terlalu besar|tidak bisa dibaca/.test(m)?m:'Browser kehabisan memori saat memproses. Coba skala lebih kecil atau foto yang lebih kecil.';say(message,'err');window.zpNotification&&window.zpNotification(_tr('HD Photo failed'),_tr(message),'error')}
 finally{busy=false;go.disabled=false;go.classList.remove('busy');go.textContent=_tr('Make it HD');setTimeout(function(){bar.hidden=true},500)}}
go.onclick=run;

$('tl-range').addEventListener('input',function(){$('tl-cmp').style.setProperty('--p',this.value+'%')});

var hdUrl=null;
function setLink(){var a=$('tl-dl');a.removeAttribute('href');if(hdUrl){URL.revokeObjectURL(hdUrl);hdUrl=null}
 var jpg=/jpe?g/i.test(file.type),base=(file.name||'foto').replace(/\.[^.]+$/,'').replace(/[^\w\-]+/g,'-').slice(0,40)||'foto',
 name=base+'-hd-'+R.s.toFixed(1).replace('.0','')+'x.'+(jpg?'jpg':'png');
 return new Promise(function(ok,no){R.c.toBlob(function(b){if(!b)return no(new Error('Foto terlalu besar untuk disimpan. Coba skala lebih kecil.'));hdUrl=URL.createObjectURL(b);a.href=hdUrl;a.download=name;ok()},jpg?'image/jpeg':'image/png',.95)})}
$('tl-new').onclick=function(){file=null;dims=null;R=null;res.hidden=true;say('');$('tl-est').textContent='';
 dz.classList.remove('has');$('tl-th').hidden=true;if($('image-file-meta'))$('image-file-meta').hidden=true;$('tl-dn').textContent='Pilih foto dari galeri atau file manager';
 $('tl-ds').textContent='Atau seret ke sini, atau tempel dengan Ctrl+V · JPG, PNG, WEBP · maks '+MAXMB+' MB';dz.scrollIntoView({behavior:'smooth',block:'center'})};
})();



(function(){
var $=function(i){return document.getElementById(i)};
var tt=[].slice.call(document.querySelectorAll('.ttab')),tp=$('tpill'),tc=$('tcard'),cur=null,x0=0,y0=0,skip=false;
function pill(){if(!cur)return;var c=cur.dataset.c;tp.style.width=cur.offsetWidth+'px';tp.style.transform='translateX('+cur.offsetLeft+'px)';tp.style.background='rgba('+c+',.85)';tp.style.boxShadow='0 0 26px rgba('+c+',.5)'}
function idx(){for(var i=0;i<tt.length;i++)if(tt[i]===cur)return i;return -1}
function pick(t,dir){if(t===cur)return;tc.style.setProperty('--sx',(dir>0?40:-40)+'px');cur=t;
 tt.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('tp-'+b.dataset.t).hidden=!on});
 tc.style.setProperty('--c',t.dataset.c);pill()}
tt.forEach(function(t,i){t.onclick=function(){pick(t,i-idx())};
 t.onkeydown=function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tt[(i+k+tt.length)%tt.length];n.focus();pick(n,k)}}});
addEventListener('resize',pill);
new MutationObserver(function(){if(!$('v-tools').hidden)requestAnimationFrame(pill)}).observe($('v-tools'),{attributes:true,attributeFilter:['hidden']});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pill);
pill();

/* glow ikut pointer */
tc.addEventListener('pointermove',function(e){var r=this.getBoundingClientRect();this.style.setProperty('--mx',(e.clientX-r.left)+'px');this.style.setProperty('--my',(e.clientY-r.top)+'px')});
})();

(function(){
var $=function(i){return document.getElementById(i)},tg=$('toast');
function toast(m){tg.textContent=m;tg.classList.add('show');clearTimeout(tg._h);tg._h=setTimeout(function(){tg.classList.remove('show')},1700)}
function say(i,t,c){var e=$(i);e.textContent=t;e.className='tl-m'+(c?' '+c:'')}
function fmt(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
/* riwayat + pindah */
function go(o){if(location.hash!==o.h)location.hash=o.h;setTimeout(function(){if(o.t){var t=$(o.t);if(t)t.click()}if(o.sc){var e=$(o.sc);if(e)e.scrollIntoView({behavior:'smooth',block:'center'})}},120)}
function rec(o){try{localStorage.setItem('zp-last',JSON.stringify(o))}catch(e){}showLast()}
$('ttabs').addEventListener('click',function(e){var t=e.target.closest('.ttab');if(t)rec({h:'#tools',t:t.id,n:t.querySelector('.tx').textContent})});
 /* pencarian cepat */
var IT=[['Spoti Play','spotify play music lagu musik','#tools','tt-spotiplay'],['YT Play','youtube play video lagu','#tools','tt-ytplay'],['Telegram','telegram contact social media kontak sosial media','#profile'],['HD Photo','hd foto photo upscale resolution resolusi','#tools','tt-hd'],['AM Prem','alight motion premium am prem','#tools','tt-am-prem'],['Web2Apk','web to apk convert website android','#tools','tt-web2apk'],['Subdomain','domain subdomain subdo dns bot website','#tools','tt-subdomain'],['Downloader','download video audio tiktok social media','#tools','tt-downloader']].map(function(a){return{n:a[0],k:a[1],h:a[2],t:a[3]||0,m:a[4]||0,sc:a[5]||0}});
var qs=$('qs'),qr=$('qr');
function find(){var q=qs.value.trim().toLowerCase();qr.textContent='';if(!q)return[];var r=IT.filter(function(i){return (i.n+' '+i.k).toLowerCase().indexOf(q)>-1}).slice(0,6);r.forEach(function(i){var b=document.createElement('button');b.type='button';b.textContent=i.n;b.onclick=function(){qs.value='';qr.textContent='';go(i)};qr.appendChild(b)});return r}
qs.oninput=find;qs.onkeydown=function(e){if(e.key==='Enter'){var r=find();if(r[0]){go(r[0]);qs.value='';qr.textContent=''}}};
})();

/* Dead input[data-dz] handler removed (all dropzones use dedicated handlers). */

(function(){
var root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(i){return document.getElementById(i)};
/* 1. tema terang/gelap dengan lingkaran meluas */
var b=$('thm');
function sync(){b.setAttribute('aria-pressed',root.dataset.theme==='dark')}sync();
var target=null,run=0;
function setTheme(next,el){target=next;
 function apply(){root.dataset.theme=next;try{if((next==='dark')===matchMedia('(prefers-color-scheme: dark)').matches)localStorage.removeItem('rt-theme');else localStorage.setItem('rt-theme',next)}catch(e){}sync();var c=$('setting-dark');if(c)c.checked=next==='dark'}
 if(still||root.classList.contains('zp-reduced-motion')){apply();return}
 var id=++run,done=function(){if(id===run){root.classList.remove('theme-anim','theme-fade');target=null}};
 if(!document.startViewTransition){root.classList.add('theme-fade');void root.offsetWidth;apply();setTimeout(done,500);return}
 var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 root.style.setProperty('--tx',x+'px');root.style.setProperty('--ty',y+'px');root.style.setProperty('--tr',R+'px');
 root.classList.add('theme-anim');
 document.startViewTransition(apply).finished.then(done,done)}
window.zpSetTheme=setTheme;
/* tema HP berubah: website langsung mengikuti */
var device=matchMedia('(prefers-color-scheme: dark)'),follow=function(){try{localStorage.removeItem('rt-theme')}catch(e){}
 root.dataset.theme=device.matches?'dark':'light';sync();var c=document.getElementById('setting-dark');if(c)c.checked=device.matches};
if(device.addEventListener)device.addEventListener('change',follow);else device.addListener(follow);
var ib=$('intro-thm');if(ib)ib.addEventListener('click',function(e){e.stopPropagation();setTheme((target||root.dataset.theme)==='dark'?'light':'dark',ib)});
b.addEventListener('click',function(){setTheme((target||root.dataset.theme)==='dark'?'light':'dark',b)});
/* 2. transisi antar halaman searah + skeleton */
var ORD={'#beranda':0,'':0,'#tools':1,'#profile':2},cur=ORD[location.hash]||0,skT;
addEventListener('hashchange',function(){var n=ORD[location.hash]||0,d=n>cur?1:n<cur?-1:0;cur=n;if(still)return;
 root.style.setProperty('--vx',d*48+'px');
 var v=document.querySelectorAll('.view');[].forEach.call(v,function(e){e.classList.remove('sk')});
 void root.offsetWidth;var a=[].filter.call(v,function(e){return !e.hidden})[0];if(!a)return;
 a.classList.add('sk');clearTimeout(skT);skT=setTimeout(function(){a.classList.remove('sk')},800)},true);
/* 3. reveal hasil HD foto */
window.revealCmp=function(){var c=$('tl-cmp');if(!c||still)return;var t0=performance.now(),D=1300,D2=450;
 c.classList.add('rev');c.style.setProperty('--p','100%');
 function e(t){return 1-Math.pow(1-t,3)}
 (function f(now){var t=now-t0,p;
  if(t<D){p=100-100*e(t/D)}else if(t<D+D2){p=50*e((t-D)/D2)}else{c.style.setProperty('--p','50%');$('tl-range').value=50;c.classList.remove('rev');return}
  c.style.setProperty('--p',p+'%');requestAnimationFrame(f)})(t0)};
})();

(function(){try{
var d=document,b=d.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var pb=d.createElement('div');pb.id='zpb';pb.setAttribute('aria-hidden','true');b.appendChild(pb);
var tb=d.querySelector('.tb'),tk=false;
function up(){tk=false;var h=d.documentElement,m=h.scrollHeight-innerHeight,y=scrollY;pb.style.transform='scaleX('+(m>0?Math.min(1,y/m):0)+')';if(tb)tb.classList.toggle('sc',y>12)}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});up();
if(!rm){d.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('.btn');if(!t)return;var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=d.createElement('span');p.className='rp';p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';t.appendChild(p);setTimeout(function(){p.remove()},700)},{passive:true})}
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
d.querySelectorAll('.tl,.plist>*').forEach(function(n){var r=n.getBoundingClientRect();if(r.top>innerHeight){n.classList.add('rv');io.observe(n)}})}
}catch(e){}})();

(function(){try{var d=document,qs=d.getElementById('qs'),qr=d.getElementById('qr');
if(qs&&qr)qs.addEventListener('input',function(){if(qs.value.trim()&&!qr.children.length){qr.innerHTML='<div class="qempty" role="status"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8.5 11h5"/></svg><div><b>No results</b>Try another keyword, like "photo" or "AM Prem".</div></div>'}});
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
d.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('a.card');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*5).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*5).toFixed(2)+'deg')},{passive:true});
d.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('a.card');if(c){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}},{passive:true})}
}catch(e){}})();

(function(){
 'use strict';
 var d=document,home=d.getElementById('v-home'),bar=d.querySelector('.tb');
 if(!home)return;
 /* Compact status label and live feature counts; existing tools and actions remain untouched. */
 var hero=home.querySelector('.hero>div');
 if(hero&&!hero.querySelector('.zp-status')){
  var badge=d.createElement('div');badge.className='zp-status';badge.innerHTML='<i aria-hidden="true"></i><span>PERSONAL HUB · READY TO EXPLORE</span>';
  var h=hero.querySelector('h1');if(h)h.parentNode.insertBefore(badge,h);
 }
 var tools=d.querySelectorAll('#ttabs .ttab').length;
 var mini=3;
 var stats=d.createElement('div');stats.className='zp-stats';stats.setAttribute('aria-label','Feature summary');
 stats.innerHTML='<div class="zp-stat"><strong>01</strong><span>Personal hub</span></div><div class="zp-stat"><strong>'+String(tools||2).padStart(2,'0')+'</strong><span>Main tools</span></div><div class="zp-stat"><strong>'+String(mini).padStart(2,'0')+'</strong><span>Support menu</span></div>';
 var feat=home.querySelector('.feat');if(feat)home.insertBefore(stats,feat);
 /* Sticky header elevation and scroll progress are passive and lightweight. */
 function scrollState(){if(bar)bar.classList.toggle('sc',window.scrollY>12)}
 window.addEventListener('scroll',scrollState,{passive:true});scrollState();
 /* Make search feedback announce results and clear its helper state when empty. */
 var search=d.getElementById('qs'),results=d.getElementById('qr');
 if(search&&results){search.setAttribute('aria-describedby','zp-search-hint');var hint=d.createElement('span');hint.id='zp-search-hint';hint.className='sub';hint.style.cssText='display:block;margin:7px 3px 0;font-size:12px';hint.textContent=_tr('Type a feature name for quick access.');search.parentNode.insertBefore(hint,results);document.addEventListener('rt-lang-change',function(){hint.textContent=_tr('Type a feature name for quick access.')});}
})();

(function(){
 var cat=document.getElementById('tcat'),sub=document.getElementById('tsub'),card=document.getElementById('tcard'),hint=document.getElementById('tool-selection-hint');
 if(!cat||!sub||!card)return;
 var featureNames={hd:'HD Photo','am-prem':'AM Prem',web2apk:'Web2Apk',subdomain:'Subdomain',downloader:'Downloader',spotiplay:'Spoti Play',ytplay:'YT Play'};
 var openGroup=null,activeFeature=null,closeTimer=0,wanted=null,fade=null;
 function isReduced(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('zp-reduced-motion')}
 function syncSub(id){
  sub.querySelectorAll('.ts').forEach(function(b){var on=b.dataset.t===id;b.setAttribute('aria-selected',String(on));b.setAttribute('aria-expanded',String(on));});
 }
 function setGroup(group){openGroup=wanted=group;clearTimeout(closeTimer);sub.classList.remove('closing');if(fade){fade.cancel();fade=null}
  sub.dataset.activeG=group||'';
  cat.querySelectorAll('.tc').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.g===group));b.setAttribute('aria-expanded',String(b.dataset.g===group));});
  sub.querySelectorAll('.ts').forEach(function(b){var hide=!group||b.dataset.g!==group;b.hidden=hide;b.style.display=hide?'none':'';});
  sub.hidden=!group; sub.style.display=group?'grid':'none';
  if(!group)sub.classList.remove('peek');
 }
 function closeFeature(){
  if(!activeFeature&&card.hidden)return;
  activeFeature=null;
  syncSub(null);
  document.querySelectorAll('#ttabs .ttab').forEach(function(b){b.setAttribute('aria-selected','false');b.tabIndex=-1;});
  if(fade){fade.cancel();fade=null}
  if(!card.hidden&&!isReduced()){
   fade=card.animate([{opacity:1,translate:'0 0',scale:1},{opacity:0,translate:'0 -10px',scale:.96}],{duration:260,easing:'cubic-bezier(.64,0,.78,0)',fill:'forwards'});
   var curFade=fade;
   curFade.onfinish=function(){if(fade===curFade){card.hidden=true;curFade.cancel();fade=null;}};
  }else{card.hidden=true;}
  if(hint)hint.textContent=openGroup?'Category selected. Pick a feature.':'Pick a category to see the tools.';
 }
 function chooseCategory(group){
  var next=wanted===group?null:group;wanted=next;clearTimeout(closeTimer);
  function finish(){setGroup(next);card.hidden=true;activeFeature=null;syncSub(null);}
  if(!next&&openGroup&&!isReduced()){
   cat.querySelectorAll('.tc').forEach(function(b){b.setAttribute('aria-selected','false');b.setAttribute('aria-expanded','false');});
   sub.classList.add('closing');
   if(!card.hidden&&!fade)fade=card.animate([{opacity:1,translate:'0 0',scale:1},{opacity:0,translate:'0 -10px',scale:.96}],{duration:260,easing:'cubic-bezier(.64,0,.78,0)',fill:'forwards'});
   closeTimer=setTimeout(finish,300)}
  else finish();
  if(hint)hint.textContent=_tr(next?'Category selected. Pick a feature.':'Pick a category to see the tools.');
 }
 function openFeature(id,toggle){
  if(!featureNames[id])return;
  if(toggle&&activeFeature===id&&!card.hidden){closeFeature();return}
  var tab=document.getElementById('tt-'+id); if(!tab)return;
  if(fade){fade.cancel();fade=null}
  activeFeature=id;
  setGroup(sub.querySelector('[data-t="'+id+'"]').dataset.g);
  card.hidden=false;
  document.querySelectorAll('#tcard [role=tabpanel]').forEach(function(panel){panel.hidden=panel.id!=='tp-'+id;});
  document.querySelectorAll('#ttabs .ttab').forEach(function(b){var active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
  syncSub(id);
  if(hint)hint.textContent=_tr('Feature ready: '+featureNames[id]+'.');
  tab.dispatchEvent(new Event('zhenzhub:feature-open'));
  requestAnimationFrame(function(){card.scrollIntoView({behavior:isReduced()?'auto':'smooth',block:'start'});});
 }
 window.zpFilterTools=function(query){var q=(query||'').trim().toLowerCase();card.hidden=true;activeFeature=null;syncSub(null);
  if(!q){setGroup(null);if(hint)hint.textContent='Pick a category to see the tools.';return}
  setGroup(null);var n=0;sub.querySelectorAll('.ts').forEach(function(b){var ok=(featureNames[b.dataset.t]+' '+_tr(featureNames[b.dataset.t])+' '+b.dataset.t).toLowerCase().indexOf(q)>-1;b.hidden=!ok;b.style.display=ok?'':'none';if(ok)n++});
  sub.hidden=!n;sub.style.display=n?'grid':'none';if(hint)hint.textContent=n?n+' features found.':'No matching tools.'};
 cat.addEventListener('click',function(e){var b=e.target.closest('.tc');if(b)chooseCategory(b.dataset.g);});
 cat.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var b=e.target.closest('.tc');if(b){e.preventDefault();chooseCategory(b.dataset.g);}}});
 sub.addEventListener('click',function(e){var b=e.target.closest('.ts');if(b)openFeature(b.dataset.t,true);});
 document.querySelectorAll('#ttabs .ttab').forEach(function(tab){tab.addEventListener('click',function(){openFeature(tab.dataset.t,false);});});
 document.addEventListener('rt-lang-change',function(){if(!hint)return;if(activeFeature)hint.textContent=_tr('Feature ready: '+featureNames[activeFeature]+'.');else hint.textContent=_tr(openGroup?'Category selected. Pick a feature.':'Pick a category to see the tools.');});
})();

/* Halaman loading: awal, dan saat pindah ke Home, Tools, Support */
(function(){
var ld=document.getElementById('ld');if(!ld)return;
var bar=ld.querySelector('b'),timer,last=null,names={home:'Home',tools:'Feature'};
var steps={"Resumi Tools":['Membaca data…','Menyiapkan tampilan…','Preparing page…'],Home:['Membuka Home…','Menyusun menu…','Preparing page…'],Tools:['Membaca tools…','Menyiapkan fitur…','Preparing page…'],Support:['Membuka Support…','Menyiapkan bantuan…','Preparing page…']},later=[];
steps.Feature=steps.Fitur=steps.Tools;
function show(name){clearTimeout(timer);later.forEach(clearTimeout);var t=document.getElementById('ld-t'),list=steps[name]||steps["Resumi Tools"];
 t.textContent=list[0];later=[setTimeout(function(){t.textContent=list[1]},450),setTimeout(function(){t.textContent=list[2]},900)];ld.classList.remove('off');
 bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';timer=setTimeout(function(){ld.classList.add('off')},1350)}
last=location.hash||'#beranda';
show(document.getElementById('intro')?'Resumi Tools':(document.querySelector('#bn a[aria-current] span, #bn a.on')||{}).textContent||'Resumi Tools');
var open=document.getElementById('welcome-open');if(open)open.addEventListener('click',function(){show('Home')});
addEventListener('hashchange',function(){var now=location.hash||'#beranda';if(now===last)return;last=now;
 var link=[].filter.call(document.querySelectorAll('#bn a'),function(x){return x.getAttribute('href')===now})[0];
 if(link&&!document.getElementById('intro'))show(link.textContent.trim())});
})();

/* Motion: satu gaya, fade + naik halus */
(function(){
var root=document.documentElement,ease='cubic-bezier(.22,1,.36,1)';
function off(){return matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('zp-reduced-motion')}
function rise(list,start,step){if(off())return;[].filter.call(list,function(e){return e&&e.getClientRects().length}).slice(0,14).forEach(function(e,i){e.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:520,delay:start+i*step,easing:ease,fill:'backwards'})})}
function view(){var v=document.querySelector('.view:not([hidden])');if(v)rise(v.children,document.querySelector('#ld:not(.off)')?1250:0,60)}
var intro=document.getElementById('intro'),open=document.getElementById('welcome-open');
if(intro&&open){var card=open.parentElement,chips=[].filter.call(card.querySelectorAll('*'),function(e){return /^0[123]\s*(Home|Tools|Support)$/.test(e.textContent.trim())});
 rise(card.children,1350,80);rise(chips,1690,130);
 new MutationObserver(function(m,o){if(!document.getElementById('intro')){o.disconnect();view();rise(document.querySelectorAll('#bn a'),1050,100)}}).observe(document.body,{childList:true})}
else view();
addEventListener('hashchange',function(){setTimeout(view,30)});
document.addEventListener('click',function(e){if(e.target.closest('.ttab,.tc,.ts'))setTimeout(function(){var p=document.querySelector('#v-tools:not([hidden]) [role=tabpanel]:not([hidden])');if(p)rise(p.children,0,45)},40)},true);
})();

/* Resumi Tools workspace upgrades: local activity, favorites, batch images, settings and PWA. */
(function(){
  'use strict';
  var $=function(id){return document.getElementById(id)};
  var tabs=[].slice.call(document.querySelectorAll('.ttab'));
  var labels={ 'tt-hd':'HD Photo','tt-am-prem':'AM Prem','tt-web2apk':'Web2Apk','tt-subdomain':'Subdomain','tt-downloader':'Downloader','tt-spotiplay':'Spoti Play','tt-ytplay':'YT Play' };
  var keys={uses:'zp-uses-v1',downloads:'zp-downloads-v1',recent:'zp-recent-v1',history:'zp-download-history-v1',favorites:'zp-favorites-v1'};
  function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}}
  function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){}}
  function count(key){var n=Number(localStorage.getItem(key)||0);return Number.isFinite(n)?n:0}
  var STAR='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>';
  function notify(message){var el=$('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(el._zpTimer);el._zpTimer=setTimeout(function(){el.classList.remove('show')},2300)}
  function stamp(){return new Date().toLocaleString(_isEN()?'en-US':'id-ID',{dateStyle:'short',timeStyle:'short'})}
  function toolName(id){return labels[id]||id}
  function bump(key){try{localStorage.setItem(key,String(count(key)+1))}catch(e){}}
  function logRecent(name){var list=read(keys.recent,[]);list.unshift({name:name,at:stamp()});write(keys.recent,list.slice(0,8));renderRecent();}
  function logDownload(name){bump(keys.downloads);var list=read(keys.history,[]);list.unshift({name:name,at:stamp()});write(keys.history,list.slice(0,12));renderHistory();updateStats();}
  function renderRecent(){var el=$('recent-list');if(!el)return;var list=read(keys.recent,[]);el.innerHTML='';if(!list.length){el.innerHTML='<p class="empty-state">'+_tr('No activity yet. Try a tool above.')+'</p>';return}list.forEach(function(item){var row=document.createElement('div');row.className='activity-item';var main=document.createElement('span');main.textContent=item.name;var time=document.createElement('small');time.textContent=item.at;row.append(main,time);el.appendChild(row)})}
  function renderHistory(){var el=$('download-list');if(!el)return;var list=read(keys.history,[]);el.innerHTML='';if(!list.length){el.innerHTML='<p class="empty-state">'+_tr('No downloads recorded yet.')+'</p>';return}list.forEach(function(item){var row=document.createElement('div');row.className='activity-item';var main=document.createElement('span');main.textContent=item.name;var time=document.createElement('small');time.textContent=item.at;row.append(main,time);el.appendChild(row)})}
  function getFavorites(){return read(keys.favorites,[]).filter(function(id){return !!labels[id]})}
  function renderFavorites(){var ids=getFavorites(),el=$('favorite-list');if(!el)return;el.innerHTML='';ids.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='favorite-link';b.innerHTML=STAR;b.append(toolName(id));b.addEventListener('click',function(){var tab=$(id);if(tab){tab.click();logRecent(toolName(id));location.hash='#tools';tab.scrollIntoView({behavior:'smooth',block:'center'})}});el.appendChild(b)});if(!ids.length)el.innerHTML='<p class="empty-state">'+_tr('No favorites yet. Tap ★ on a tool to save it.')+'</p>';if($('favorite-count'))$('favorite-count').textContent=ids.length;if($('stat-favorites'))$('stat-favorites').textContent=ids.length;document.querySelectorAll('.fav-btn').forEach(function(star){var on=ids.indexOf(star.dataset.id)>-1;star.setAttribute('aria-pressed',String(on));star.innerHTML=STAR;star.setAttribute('aria-label',_tr((on?'Remove from':'Add to')+' favorites: '+toolName(star.dataset.id)))})}
  function updateStats(){if($('stat-uses'))$('stat-uses').textContent=count(keys.uses);if($('stat-downloads'))$('stat-downloads').textContent=count(keys.downloads);if($('stat-favorites'))$('stat-favorites').textContent=getFavorites().length}
  tabs.forEach(function(tab){
    var head=document.querySelector('#tp-'+tab.dataset.t+' .head');
    if(head){var star=document.createElement('button');star.type='button';star.className='fav-btn';star.dataset.id=tab.id;head.appendChild(star);
      star.addEventListener('click',function(){var ids=getFavorites(),at=ids.indexOf(tab.id);if(at>-1)ids.splice(at,1);else ids.push(tab.id);write(keys.favorites,ids);renderFavorites();notify(_tr(at>-1?'Removed from favorites':'Added to favorites'))})}
    tab.addEventListener('click',function(){bump(keys.uses);logRecent(toolName(tab.id));updateStats()})});
  renderRecent();renderHistory();renderFavorites();updateStats();
  if($('clear-activity'))$('clear-activity').addEventListener('click',function(){write(keys.recent,[]);renderRecent();notify(_tr('Recent activity cleared'))});
  if($('clear-downloads'))$('clear-downloads').addEventListener('click',function(){write(keys.history,[]);renderHistory();notify(_tr('Download history cleared'))});
  if($('show-favorites'))$('show-favorites').addEventListener('click',function(){var ids=getFavorites();if(!ids.length){notify(_tr('No favorite tools yet'));return}if($('tools-search'))$('tools-search').value='';$('v-tools').scrollIntoView({behavior:'smooth'});var first=$(ids[0]);if(first){first.click();first.scrollIntoView({behavior:'smooth',block:'center'})}});
  if($('tools-search'))$('tools-search').addEventListener('input',function(){window.zpFilterTools&&window.zpFilterTools(this.value)});
  var search=$('qs');if(search){search.addEventListener('keydown',function(e){if(e.key==='Enter'){setTimeout(function(){if(location.hash==='#tools'&&$('tools-search'))$('tools-search').value=search.value},130)}})}
  document.addEventListener('keydown',function(e){if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(location.hash!=='#tools')location.hash='#tools';setTimeout(function(){$('tools-search')&&$('tools-search').focus()},100)}});
  /* Track existing one-click download actions without changing their processing code. */
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#tl-dl,#wa-dl,#dl-list a');if(!t||!t.getAttribute('href'))return;
    logDownload({'tl-dl':'HD Photo','wa-dl':'Web2Apk APK'}[t.id]||t.textContent)});
  document.addEventListener('rt-lang-change',function(){renderRecent();renderHistory();renderFavorites();});

  /* Quick settings modal. */
  var modal=$('settings-modal'),opener=$('settings-open'),close=$('settings-close');
  function syncSettings(){if($('setting-dark'))$('setting-dark').checked=document.documentElement.dataset.theme==='dark';if($('setting-motion'))$('setting-motion').checked=document.documentElement.classList.contains('zp-reduced-motion')}
  var previousFocus=null;
  function openSettings(){if(!modal)return;previousFocus=document.activeElement;syncSettings();modal.hidden=false;document.body.classList.add('modal-open');close&&close.focus()}
  function closeSettings(){if(!modal||modal.hidden)return;modal.hidden=true;document.body.classList.remove('modal-open');(previousFocus||opener)&&((previousFocus||opener).focus());}
  if(opener)opener.addEventListener('click',openSettings);if(close)close.addEventListener('click',closeSettings);if($('settings-done'))$('settings-done').addEventListener('click',closeSettings);if(modal)modal.addEventListener('click',function(e){if(e.target===modal)closeSettings()});
  document.addEventListener('keydown',function(e){
    if(!modal||modal.hidden)return;
    if(e.key==='Escape'){e.preventDefault();closeSettings();return}
    if(e.key==='Tab'){
      var focusable=modal.querySelectorAll('button:not([disabled]),input:not([disabled]),[href],select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
      if(!focusable.length)return;var first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  if($('setting-dark'))$('setting-dark').addEventListener('change',function(){window.zpSetTheme(this.checked?'dark':'light',this.parentElement)});
  if($('setting-motion'))$('setting-motion').addEventListener('change',function(){document.documentElement.classList.toggle('zp-reduced-motion',this.checked);try{localStorage.setItem('zp-reduced-motion',this.checked?'1':'0')}catch(e){}});
  try{if(localStorage.getItem('zp-reduced-motion')==='1')document.documentElement.classList.add('zp-reduced-motion')}catch(e){}
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('zp-reduced-motion');
  if($('thm'))$('thm').addEventListener('click',function(){setTimeout(syncSettings,0)});

  /* Installable/offline app shell. */
  if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){})})}
})();


/* AM Premium: two-step third-party REST API integration. Magic links are never persisted. */
(function(){
  var $=function(id){return document.getElementById(id)};
  var proxy='/.netlify/functions/am-prem';
  var email=$('am-prem-email'),link=$('am-prem-link'),send=$('am-prem-send'),verify=$('am-prem-verify');
  if(!email||!link||!send||!verify)return;
  function status(id,message,kind){var el=$(id);el.textContent=message;el.className='tl-m'+(kind?' '+kind:'')}
  function busy(button,on,label){button.disabled=on;if(on){button.dataset.old=button.textContent;button.textContent=label}else{button.textContent=button.dataset.old||button.textContent}}
  async function request(action,payload){
    var controller=new AbortController(),timer=setTimeout(function(){controller.abort()},15000);
    try{
      var response=await fetch(proxy,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(Object.assign({action:action},payload)),cache:'no-store',credentials:'same-origin',signal:controller.signal});
      var raw=await response.text(),data;
      try{data=JSON.parse(raw)}catch(_){
        if(response.status===404||/^\s*<!doctype html|^\s*<html/i.test(raw)){
          throw new Error('Netlify Function AM Premium tidak ditemukan (HTTP '+response.status+'). Kemungkinan folder netlify/functions belum ikut ter-deploy. Deploy seluruh project melalui Git atau Netlify CLI, bukan hanya Drop files.')
        }
        throw new Error('Server mengembalikan respons non-JSON (HTTP '+response.status+'). Periksa deployment Function dan log Netlify.')
      }
      if(!response.ok||data.success===false)throw new Error(data.message||('Permintaan gagal (HTTP '+response.status+').'))
      return data;
    }finally{clearTimeout(timer)}
  }
  function validEmail(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&value.length<=254}
  function extractMagicLink(raw){
    // Scraper contract: send the complete HTTPS URL unchanged to the verifier.
    // Encoded query fragments are not complete links and must not be reconstructed.
    try{
      var url=new URL(raw);
      var hosts=['alight-creative.firebaseapp.com','alightcreative.com','www.alightcreative.com'];
      if(url.protocol==='https:'&&hosts.indexOf(url.hostname)!==-1)return raw;
    }catch(_){}
    return null;
  }
  send.addEventListener('click',async function(){
    var value=email.value.trim().toLowerCase();
    if(!validEmail(value)){status('am-prem-send-msg','Masukkan alamat email yang valid.','err');email.focus();return}
    busy(send,true,_tr('Sending…'));status('am-prem-send-msg','Menghubungi layanan API…');
    try{var data=await request('send-link',{email:value});status('am-prem-send-msg',data.message||'Permintaan berhasil dikirim. Periksa kotak masuk dan folder spam.','okk');window.zpNotification&&window.zpNotification('AM Prem','Permintaan magic link berhasil dikirim. Periksa email akunmu.','success');link.focus()}
    catch(error){var msg=error.name==='AbortError'?'Permintaan melewati batas waktu. Coba lagi.':error.message||'Gagal mengirim magic link.';status('am-prem-send-msg',msg,'err');window.zpNotification&&window.zpNotification('AM Prem gagal',msg,'error')}
    finally{busy(send,false)}
  });
  verify.addEventListener('click',async function(){
    var value=email.value.trim().toLowerCase(),magicLink=link.value.trim();
    if(!validEmail(value)){status('am-prem-verify-msg','Masukkan email akun yang valid terlebih dahulu.','err');email.focus();return}
    if(!$('am-prem-consent').checked){status('am-prem-verify-msg','Konfirmasi izin pemilik akun terlebih dahulu.','err');return}
    var normalizedLink=extractMagicLink(magicLink);
    if(!normalizedLink){status('am-prem-verify-msg','URL Magic Link tidak valid. Salin URL HTTPS lengkap dari email resmi Alight Motion, bukan hanya potongan apiKey/oobCode.','err');link.focus();return}
    busy(verify,true,_tr('Verifying…'));status('am-prem-verify-msg','Memverifikasi tautan. Jangan tutup halaman…');
    try{
      var data=await request('verify-link',{email:value,magicLink:normalizedLink});
      link.value='';
      var result=$('am-prem-result');result.replaceChildren();
      var title=document.createElement('strong');title.textContent=data.premium===true||data.membershipStatus==='PREMIUM_ACTIVE'?'Premium aktif':'Verifikasi berhasil';result.appendChild(title);
      [['UID',data.uid],['Status',data.membershipStatus],['Paket',data.planName],['Berlaku hingga',data.validUntil],['Order ID',data.orderId]].forEach(function(pair){if(pair[1]){var row=document.createElement('p'),label=document.createElement('b');label.textContent=pair[0]+': ';row.append(label,document.createTextNode(String(pair[1])));result.appendChild(row)}});
      result.hidden=false;status('am-prem-verify-msg',data.message||'Proses verifikasi selesai.','okk');window.zpNotification&&window.zpNotification('AM Prem','Proses verifikasi selesai.','success');
    }catch(error){var msg=error.name==='AbortError'?'Verifikasi melewati batas waktu. Periksa status akun sebelum mencoba ulang.':error.message||'Verifikasi gagal.';status('am-prem-verify-msg',msg,'err');window.zpNotification&&window.zpNotification('Verifikasi AM Prem gagal',msg,'error')}
    finally{busy(verify,false)}
  });
})();



/* Persistent notification center. Sensitive form values and magic links are never recorded. */
(function(){
  'use strict';
  var $=function(id){return document.getElementById(id)},key='zp-notifications-v1',panel=$('notification-panel'),trigger=$('notification-open'),listEl=$('notification-list'),badge=$('notification-count');
  if(!panel||!trigger||!listEl)return;
  function read(){try{return JSON.parse(localStorage.getItem(key)||'[]').filter(function(x){return x&&typeof x.title==='string'&&typeof x.message==='string'}).slice(0,30)}catch(e){return[]}}
  function write(items){try{localStorage.setItem(key,JSON.stringify(items.slice(0,30)))}catch(e){}}
  function stamp(){return new Date().toLocaleString(_isEN()?'en-US':'id-ID',{dateStyle:'medium',timeStyle:'short'})}
  function render(){var items=read(),unread=items.filter(function(x){return !x.read}).length;badge.textContent=unread>9?'9+':String(unread);badge.hidden=!unread;trigger.setAttribute('aria-label',_tr(unread?'Notification center, '+unread+' unread':'Notification center'));listEl.replaceChildren();if(!items.length){var empty=document.createElement('p');empty.className='empty-state';empty.textContent=_tr('No notifications yet.');listEl.appendChild(empty);return}items.forEach(function(item){var row=document.createElement('article');row.className='notification-item '+(item.read?'is-read':'');var mark=document.createElement('i');mark.className='notification-mark '+(item.type||'info');mark.setAttribute('aria-hidden','true');var body=document.createElement('div'),title=document.createElement('strong'),message=document.createElement('p'),time=document.createElement('small');title.textContent=item.title;message.textContent=item.message;time.textContent=item.at;body.append(title,message,time);row.append(mark,body);listEl.appendChild(row)})}
  window.zpNotification=function(title,message,type){var items=read();items.unshift({title:String(title||'Notification').slice(0,80),message:String(message||'').slice(0,220),type:['success','error','info'].includes(type)?type:'info',at:stamp(),read:false});write(items);render()};
  function open(){panel.hidden=false;trigger.setAttribute('aria-expanded','true')}
  function close(){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}
  trigger.addEventListener('click',function(){panel.hidden?open():close()});document.addEventListener('click',function(e){if(!e.target.closest('.notification-wrap'))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){close();trigger.focus()}});
  $('notification-read-all').addEventListener('click',function(){write(read().map(function(x){x.read=true;return x}));render()});
  $('notification-clear').addEventListener('click',function(){write([]);render()});
  render();
  document.addEventListener('rt-lang-change',render);
})();


/* Progressive visual enhancements: Vanta NET, Rough Notation and Lottie. */
(function(){
 var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function init(){
  var hero=document.getElementById('hero-vanta');
  if(hero&&!reduce&&window.VANTA&&window.VANTA.NET){try{window.__zhVanta=window.VANTA.NET({el:hero,THREE:window.THREE,mouseControls:true,touchControls:true,gyroControls:false,minHeight:220,minWidth:200,scale:1,scaleMobile:.7,color:0x55c4f7,backgroundColor:0x101e25,points:8,maxDistance:19,spacing:17,showDots:true});}catch(e){}}
  if(window.RoughNotation&&window.RoughNotation.annotate){var target=document.querySelector('#v-home .hero h1');if(target){try{window.RoughNotation.annotate(target,{type:'underline',color:'#00aeff',strokeWidth:2,iterations:1,animationDuration:650}).show();}catch(e){}}}
  var mark=document.getElementById('welcome-lottie');
  if(mark&&window.lottie){try{window.lottie.loadAnimation({container:mark,renderer:'svg',loop:true,autoplay:true,animationData:{v:'5.7.4',fr:30,ip:0,op:60,w:64,h:64,nm:'Purple logo pulse',ddd:0,assets:[],layers:[{ddd:0,ind:1,ty:4,nm:'Orbit',sr:1,ks:{o:{a:0,k:75},r:{a:1,k:[{t:0,s:[0]},{t:60,s:[360]}]},p:{a:0,k:[32,32,0]},a:{a:0,k:[0,0,0]},s:{a:0,k:[100,100,100]}},ao:0,shapes:[{ty:'el',p:{a:0,k:[0,0]},s:{a:0,k:[48,48]},nm:'Ellipse Path'},{ty:'st',c:{a:0,k:[0.85,0.65,1,1]},o:{a:0,k:90},w:{a:0,k:2},lc:2,lj:2,nm:'Stroke'},{ty:'tr',p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100}}],ip:0,op:60,st:0,bm:0}]}});}catch(e){}}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Web2Apk */
(function(){
var $=function(i){return document.getElementById(i)},form=$('wa-form');if(!form)return;
var BASE='https://rfweb2apk.rfdevv.com';
function progress(p,label){var bar=$('wa-bar');bar.hidden=false;bar.style.setProperty('--w',p+'%');bar.setAttribute('aria-valuenow',Math.round(p));say(label||(p<15?'Menyiapkan data…':p<70?'Building APK…':'Preparing result…'))}
function say(t,c){$('wa-msg').textContent=t;$('wa-msg').className='tl-m'+(c?' '+c:'')}
function defaultIcon(name){var c=document.createElement('canvas');c.width=c.height=512;var x=c.getContext('2d');x.fillStyle='#0a648f';x.fillRect(0,0,512,512);x.fillStyle='#fff';x.font='bold 280px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(name.charAt(0).toUpperCase(),256,276);return new Promise(function(r){c.toBlob(r,'image/png')})}
async function send(url,body){
 var res=await fetch(url,{method:'POST',body:body,signal:AbortSignal.timeout(130000)});
 var data=await res.json().catch(function(){return null});
 if(res.ok&&data&&data.success&&data.downloadUrl)return data;
 var e=new Error((data&&data.message)||'Build gagal. Coba lagi.');e.server=true;throw e}
form.addEventListener('submit',async function(ev){
 ev.preventDefault();
 var url=$('wa-url').value.trim(),name=$('wa-name').value.trim(),pkg=$('wa-pkg').value.trim(),file=$('wa-icon').files[0],btn=$('wa-go');
 if(!/^https?:\/\/\S+\.\S+/i.test(url))return say('Masukkan URL yang valid (https://…).','err');
 if(!name)return say('App name wajib diisi.','err');
 if(!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(pkg))return say('Format package name: com.example.myapp (huruf kecil).','err');
 if(file&&file.size>2097152)return say('Icon maksimal 2 MB.','err');
 btn.disabled=true;btn.textContent=_tr('Building…');$('wa-res').hidden=true;progress(3,'Membaca data…');
 /* API tidak mengirim progres, jadi angka build diperkirakan dari waktu (maks 90%) */
 var began=Date.now(),tick=setInterval(function(){progress(Math.max(3,90*(1-Math.exp(-(Date.now()-began)/40000))))},500);
 try{
  var icon=file||await defaultIcon(name),fd=new FormData();
  [['appName',name],['packageName',pkg],['versionName','1.0'],['versionCode','1'],['url',url],['splashType','image'],['orientation','auto']].forEach(function(p){fd.append(p[0],p[1])});
  fd.append('icon',icon,icon.type==='image/jpeg'?'icon.jpg':'icon.png');
  var data;
  try{data=await send(BASE+'/api/apk/build',fd)}
  catch(e){if(e.server||e.name==='TimeoutError')throw e;data=await send('/.netlify/functions/web2apk',fd)}
  await window.zpProxyReady;window.zpDownloadLink($('wa-dl'),new URL(data.downloadUrl,BASE).href,(pkg||'app')+'.apk');clearInterval(tick);progress(100,'Done');$('wa-res').hidden=false;say(_tr('Done. APK is ready to download.'),'okk');
 }catch(e){$('wa-bar').hidden=true;say(e.server?e.message:e.name==='TimeoutError'?'Build terlalu lama. Coba lagi nanti.':'Tidak bisa menghubungi server. Coba lagi.','err')}
 finally{clearInterval(tick);btn.disabled=false;btn.textContent=_tr('Build APK')}
});
})();

/* Web2Apk: kotak upload icon, gaya sama dengan HD Foto */
(function(){
var $=function(i){return document.getElementById(i)},dz=$('wa-dz'),inp=$('wa-icon'),img=$('wa-th'),url=null;if(!dz)return;
function show(){var f=inp.files[0],bad=f&&(!/^image\/(png|jpeg)$/.test(f.type)||f.size>2097152);
 if(bad)inp.value='';
 if(url)URL.revokeObjectURL(url);url=f&&!bad?URL.createObjectURL(f):null;
 if(url)img.src=url;img.hidden=!url;dz.classList.toggle('has',!!url);
 $('wa-dn').textContent=url?f.name:'Pilih atau drop icon';
 $('wa-ds').textContent=bad?'File harus PNG/JPG, maks 2 MB':url?'Tap untuk ganti icon':'PNG atau JPG · maks 2 MB'}
inp.addEventListener('change',show);
dz.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();inp.click()}});
['dragenter','dragover'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.add('on')})});
['dragleave','drop'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.remove('on')})});
dz.addEventListener('drop',function(e){if(e.dataTransfer.files.length){inp.files=e.dataTransfer.files;show()}});
})();

/* Downloader */
(function(){
var $=function(i){return document.getElementById(i)},form=$('dl-form');if(!form)return;
var API='https://api.nexray.loc.cc/downloader/aio';
function say(t,c){$('dl-msg').textContent=t;$('dl-msg').className='tl-m'+(c?' '+c:'')}
function prog(p,t){$('dl-bar').hidden=false;$('dl-bar').style.setProperty('--w',p+'%');$('dl-bar').setAttribute('aria-valuenow',p);say(t)}
function safe(u){return typeof u==='string'&&/^https:\/\//i.test(u)}
async function call(url){
 var res=await fetch(url,{signal:AbortSignal.timeout(60000)}),data=await res.json().catch(function(){return null});
 var r=data&&data.result,list=r&&Array.isArray(r.medias)?r.medias.filter(function(m){return safe(m.url)}):[];
 if(res.ok&&data.status&&!r.error&&list.length)return{r:r,list:list};
 var e=new Error('Media tidak ditemukan. Cek link-nya lalu coba lagi.');e.server=true;throw e}
function label(m){var kind=m.type==='audio'?'Audio':m.type==='image'?'Image':'Video';
 var q=({hd_no_watermark:'HD, no watermark',no_watermark:'No watermark',watermark:'Watermark',audio:''})[m.quality];
 if(q===undefined)q=String(m.quality||'').replace(/_/g,' ');
 return 'Download '+kind+(q?' · '+q:'')+(m.data_size?' · '+(m.data_size/1048576).toFixed(1)+' MB':'')}
form.addEventListener('submit',async function(ev){
 ev.preventDefault();var link=$('dl-url').value.trim(),btn=$('dl-go');
 if(!safe(link))return say('Masukkan link yang valid (https://…).','err');
 btn.disabled=true;btn.textContent=_tr('Processing…');$('dl-res').hidden=true;prog(20,_tr('Checking link…'));
 var later=setTimeout(function(){prog(65,'Mengambil media…')},900),qs='?'+new URLSearchParams({url:link});
 try{var out;
  try{out=await call(API+qs)}catch(e){if(e.server||e.name==='TimeoutError')throw e;out=await call('/.netlify/functions/downloader'+qs)}
  var t=$('dl-thumb');t.hidden=!safe(out.r.thumbnail);if(!t.hidden)t.src=out.r.thumbnail;
  $('dl-title').textContent=[out.r.author,out.r.title].filter(Boolean).join(' — ').slice(0,180);
  var box=$('dl-list');box.textContent='';await window.zpProxyReady;
  out.list.forEach(function(m,i){var a=document.createElement('a');a.className='btn';a.textContent=label(m);
   var ext=String(m.extension||(m.type==='audio'?'mp3':m.type==='image'?'jpg':'mp4')).replace(/\W/g,'').slice(0,5);
   window.zpDownloadLink(a,m.url,'resumi-'+Date.now()+'-'+(i+1)+'.'+ext);box.appendChild(a)});
  clearTimeout(later);prog(100,_tr('Done. Choose a format to download.'));$('dl-msg').className='tl-m okk';$('dl-res').hidden=false;
 }catch(e){$('dl-bar').hidden=true;say(e.server?e.message:'Tidak bisa menghubungi server. Coba lagi.','err')}
 finally{clearTimeout(later);btn.disabled=false;btn.textContent=_tr('Get Media')}
});
})();

/* Spoti Play & YT Play: player resmi + tombol Unduh MP3 */
document.querySelectorAll('.play-form').forEach(function(f){
 var msg=f.nextElementSibling,box=msg.nextElementSibling,btn=f.querySelector('button'),src=f.dataset.src;
 function say(t,c){msg.textContent=_tr(t);msg.className='tl-m'+(c?' '+c:'')}
 function safeHttps(u){return typeof u==='string'&&/^https:\/\//i.test(u)}
 function fname(t,fb){var s=String(t||fb||'audio').replace(/[^\w.-]+/g,'_').replace(/^_+|_+$/g,'').slice(0,50)||'audio';return s+'.mp3'}
 f.addEventListener('submit',async function(e){
  e.preventDefault();var q=f.q.value.trim();if(!q)return;
  btn.disabled=true;box.textContent='';say('Searching…');
  try{
   var res=await fetch('/.netlify/functions/play?'+new URLSearchParams({src:src,q:q}),{signal:AbortSignal.timeout(15000)}),d=await res.json();
   if(res.status===404)return say('Nothing found. Try another title.','err');
   if(!d.status||!/^[\w-]{11,22}$/.test(d.id))throw 0;
   var i=document.createElement('iframe');i.title=d.title||q;i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
   i.src=src==='yt'?'https://www.youtube-nocookie.com/embed/'+d.id:'https://open.spotify.com/embed/track/'+d.id;
   i.style.cssText='display:block;width:100%;border:0;border-radius:16px;margin-top:12px;'+(src==='yt'?'aspect-ratio:16/9':'height:152px');
   box.appendChild(i);
   var row=document.createElement('div');row.className='btns';row.style.marginTop='12px';
   var name=fname(d.title||q,src+'-'+d.id);
   await window.zpProxyReady;
   if(safeHttps(d.audio)){
    var a=document.createElement('a');a.className='btn';a.textContent=_tr('Download MP3');
    window.zpDownloadLink(a,d.audio,name);row.appendChild(a);
   }else{
    var db=document.createElement('button');db.type='button';db.className='btn';db.textContent=_tr('Download MP3');
    var pageUrl=src==='yt'?'https://www.youtube.com/watch?v='+d.id:'https://open.spotify.com/track/'+d.id;
    db.addEventListener('click',async function(){
     db.disabled=true;db.textContent=_tr('Getting MP3…');say('Getting MP3…');
     try{
      var dr=await fetch('/.netlify/functions/downloader?'+new URLSearchParams({url:pageUrl}),{signal:AbortSignal.timeout(25000)});
      var dd=await dr.json().catch(function(){return null});
      var list=(dd&&dd.result&&Array.isArray(dd.result.medias))?dd.result.medias.filter(function(m){return safeHttps(m.url)}):[];
      var pick=list.find(function(m){return m.type==='audio'||/mp3|m4a/i.test(m.extension||'')})||list[0];
      if(!pick){say('MP3 unavailable. Try another title.','err');return}
      var a=document.createElement('a');window.zpDownloadLink(a,pick.url,name);a.click();
      say('MP3 is ready to download.','okk');
     }catch(_){say('MP3 unavailable. Try another title.','err')}
     finally{db.disabled=false;db.textContent=_tr('Download MP3')}
    });
    row.appendChild(db);
   }
   box.appendChild(row);say('')
  }catch(err){say('Cannot reach the server. Please try again.','err')}
  finally{btn.disabled=false}
 });
});

/* Help Center: buka dan tutup dengan animasi */
(function(){
var ease='cubic-bezier(.22,1,.36,1)';
document.querySelectorAll('#v-profile details').forEach(function(d){
 var sum=d.querySelector('summary'),body=sum.nextElementSibling,anim=null,fade=null,opening=d.open;
 sum.addEventListener('click',function(e){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('zp-reduced-motion'))return;
  e.preventDefault();
  var from=d.offsetHeight;                       /* tinggi saat ini, termasuk bila sedang bergerak */
  opening=anim?!opening:!d.open;
  if(anim)anim.cancel();if(fade)fade.cancel();
  d.open=true;d.classList.toggle('closing',!opening);
  var full=d.offsetHeight;d.open=false;var shut=d.offsetHeight;d.open=true;
  d.style.overflow='hidden';
  anim=d.animate([{height:from+'px'},{height:(opening?full:shut)+'px'}],{duration:420,easing:ease,fill:'forwards'});
  var seen={opacity:1,translate:'0 0'},gone={opacity:0,translate:'0 -8px'};
  fade=body.animate(opening?[gone,seen]:[seen,gone],{duration:420,easing:ease,fill:'forwards'});
  anim.onfinish=function(){d.open=opening;d.classList.remove('closing');d.style.overflow='';anim.cancel();fade.cancel();anim=fade=null};
 });
});
})();

/* Subdomain */
(function(){
var $=function(i){return document.getElementById(i)},form=$('sd-form');if(!form)return;
function say(t,c){$('sd-msg').textContent=t;$('sd-msg').className='tl-m'+(c?' '+c:'')}
function prog(p,t){$('sd-bar').hidden=false;$('sd-bar').style.setProperty('--w',p+'%');$('sd-bar').setAttribute('aria-valuenow',p);say(t)}
form.addEventListener('submit',async function(ev){
 ev.preventDefault();var btn=$('sd-go');
 var body={name:$('sd-name').value.trim(),type:$('sd-type').value,target:$('sd-target').value.trim()};
 if(!body.name||!body.target)return say('Isi semua kolom.','err');
 btn.disabled=true;btn.textContent=_tr('Processing…');prog(25,_tr('Checking name…'));
 var later=setTimeout(function(){prog(70,'Membuat record DNS…')},800);
 try{
  var res=await fetch('/.netlify/functions/subdomain',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)});
  var data=await res.json().catch(function(){return null});
  if(!res.ok||!data||!data.success)throw new Error((data&&data.message)||'Function belum ter-deploy.');
  clearTimeout(later);prog(100,'Done. '+data.domain+' → '+data.target);$('sd-msg').className='tl-m okk';
 }catch(e){clearTimeout(later);$('sd-bar').hidden=true;say(e.name==='TimeoutError'||e.name==='TypeError'?'Tidak bisa menghubungi server. Coba lagi.':e.message,'err')}
 finally{btn.disabled=false;btn.textContent=_tr('Create Subdomain')}
});
})();
