/* Resumi Tools i18n: ENG (default) / IND toggle matching theme button animation. */
(function(){
var KEY='rt-lang';
var PAIRS=[
 // Loading bar & intro
 ['Membaca data…','Reading data…'],
 ['Menyiapkan tampilan…','Preparing view…'],
 ['Membuka Home…','Opening Home…'],
 ['Menyusun menu…','Building menu…'],
 ['Membaca tools…','Loading tools…'],
 ['Menyiapkan fitur…','Preparing features…'],
 ['Membuka Support…','Opening Support…'],
 ['Menyiapkan bantuan…','Preparing help…'],
 ['Membaca foto…','Reading photo…'],
 ['Preparing page…','Preparing page…'],
 ['One space untuk akses berbagai digital tools dengan lebih praktis.','One space to access digital tools right from your browser.'],
 ['Isi website','Site sections'],
 ['Ganti tema terang atau gelap','Switch light or dark theme'],
 ['Ganti bahasa (IND / ENG)','Switch language (IND / ENG)'],
 // Header, notifications, settings, nav
 ['Resumi Tools — Beranda','Resumi Tools — Home'],
 ['Beranda','Home'],
 ['Pusat notifikasi','Notification center'],
 ['Notifikasi','Notifications'],
 ['Belum ada notification.','No notifications yet.'],
 ['Pengaturan cepat','Quick settings'],
 ['Pengaturan','Settings'],
 ['Tutup pengaturan','Close settings'],
 ['Switch tampilan light atau dark.','Switch between light and dark mode.'],
 ['Pakai motion yang lebih simple.','Use simpler animations.'],
 ['Bahasa','Language'],
 ['Pilih tampilan English atau Indonesia.','Switch interface between English and Indonesian.'],
 ['Navigasi utama','Main navigation'],
 // Home
 ['Tools dan support','Tools and support'],
 ['Resumi Tools hadir dengan berbagai digital tools yang simple dan mudah dipakai, langsung dari browser.','Resumi Tools brings simple digital tools you can use straight from your browser.'],
 ['Pencarian cepat','Quick search'],
 ['Guide dan bantuan via Telegram.','Guides and help via Telegram.'],
 ['HD Foto, AM Prem, Lyric Motion, Lirik Coding, Web2Apk, Downloader, dan Subdomain.','HD Photo, AM Prem, Lyric Motion, Coding Lyrics, Web2Apk, Downloader, and Subdomain.'],
 ['Ringkasan penggunaan','Usage summary'],
 ['Usage stats tersimpan di device ini.','Usage stats are saved on this device.'],
 ['Lokal','Local'],
 // Support
 ['Need help? Temukan guide, jawaban, dan official contact Resumi Tools di sini.','Need help? Find guides, answers, and official Resumi Tools contact here.'],
 ['Quick answers untuk pertanyaan umum seputar website.','Quick answers to common questions about the site.'],
 ['How to pakai tools-nya?','How do I use the tools?'],
 ['Buka menu Tools, pilih fitur yang tersedia, masukkan file sesuai petunjuk, lalu jalankan proses dan unduh hasilnya.','Open Tools, pick a feature, add your file, run it, and download the result.'],
 ['Kenapa process tools gagal?','Why did a tool fail?'],
 ['Periksa koneksi internet, format dan ukuran file, lalu coba kembali. Jika masih bermasalah, hubungi kontak resmi dengan menyertakan nama fitur dan pesan error.','Check your internet connection, file format, and file size, then try again. If it still fails, message official support with the feature name and error text.'],
 ['Kirim question, technical issue, atau saran development.','Send questions, bug reports, or feature ideas.'],
 ['Saat melapor, sertakan nama fitur, perangkat/browser, dan tangkapan layar kendala. Jangan kirim kata sandi atau data pribadi yang bersifat rahasia.','Include the feature name, device or browser, and a screenshot of the issue. Never send passwords or private credentials.'],
 // Tools index
 ['Pakai HD Foto, AM Prem, Lyric Motion, Lirik Coding, Web2Apk, dan Subdomain di Tools, serta Downloader di Download.','Use HD Photo, AM Prem, Lyric Motion, Coding Lyrics, Web2Apk, and Subdomain in Tools, plus Downloader in Download.'],
 ['Cari tools','Search tools'],
 ['No favorite yet. Tap ★ di tools untuk save.','No favorites yet. Tap ★ on a tool to save it.'],
 ['Running di device kamu','Runs on your device'],
 ['Kategori alat','Tool categories'],
 ['Alat dalam kategori','Tools in category'],
 ['Pilih category untuk lihat feature list.','Pick a category to see the tools.'],
 ['No activity yet. Coba salah satu tools.','No activity yet. Try a tool above.'],
 ['Belum ada download yang tercatat.','No downloads recorded yet.'],
 // HD Foto
 ['Upscale resolution dan sharpness foto','Upscale photo resolution and sharpness'],
 ['Adjust foto, cek file detail, lalu compare hasil sebelum download.','Adjust your photo, check file details, and compare before downloading.'],
 ['Pilih atau drop foto','Choose or drop a photo'],
 ['Atau seret ke sini, atau tempel dengan Ctrl+V · JPG, PNG, WEBP · maks 15 MB','Drag here or paste with Ctrl+V · JPG, PNG, WEBP · max 15 MB'],
 ['Dimensi','Dimensions'],
 ['Ukuran','Size'],
 ['Skala','Scale'],
 ['Skala pembesaran','Upscale factor'],
 ['Kurangi noise dan bintik','Reduce noise and grain'],
 ['HD siap','HD ready'],
 ['Sesudah','After'],
 ['Sebelum','Before'],
 ['Foto hasil HD','HD result photo'],
 ['Foto asli','Original photo'],
 ['Geser untuk membandingkan sebelum dan sesudah','Drag to compare before and after'],
 ['Privasi terjaga: foto diproses di device kamu, tanpa upload.','Private: photos are processed on your device with no upload.'],
 ['Memproses','Processing'],
 // AM Prem
 ['Kirim magic link dan verifikasi aktivasi Alight Motion Premium','Send a magic link and verify Alight Motion Premium activation'],
 ['Kirim Magic Link','Send Magic Link'],
 ['Masukkan email akun Alight Motion untuk meminta tautan verifikasi.','Enter your Alight Motion account email to request a verification link.'],
 ['Email akun','Account email'],
 ['nama@email.com','you@email.com'],
 ['Verifikasi & Aktivasi','Verify & Activate'],
 ['Buka email resmi Alight Motion, lalu salin tautan verifikasi lengkap.','Open the official Alight Motion email and copy the full verification link.'],
 ['Magic link dari email resmi','Magic link from official email'],
 ['Saya pemilik akun atau mendapat izin dari pemilik akun. Saya memahami Magic Link adalah kredensial login sementara dan akan dikirim ke API SatriaM untuk diverifikasi.','I own this account or have permission from the owner. I understand the Magic Link is a temporary login credential sent to the SatriaM API for verification.'],
 ['Verifikasi Magic Link','Verify Magic Link'],
 ['Data akun diproses oleh layanan pihak ketiga. Gunakan hanya akun milikmu atau yang kamu punya izin.','Account data is processed by a third-party service. Only use accounts you own or have permission to access.'],
 // Lyric Motion
 ['Create lyric video dari judul lagu','Create a lyric video from a song title'],
 ['Boleh tambahkan rentang waktu, contoh: seize the day avenged sevenfold 0:58-1:10','You can add a time range, e.g. seize the day avenged sevenfold 0:58-1:10'],
 ['Kosongkan untuk tema default, atau ketik custom theme.','Leave blank for the default theme, or type a custom theme.'],
 ['Judul lagu diproses oleh layanan pihak ketiga. Proses bisa memakan beberapa menit.','Song titles are processed by a third-party service and may take a few minutes.'],
 // Lirik Coding
 ['Lirik Coding','Coding Lyrics'],
 ['Video lirik 9:16 bergaya VS Code','9:16 VS Code style lyric video'],
 ['Pilih atau drop MP4 / MP3','Choose or drop MP4 / MP3'],
 ['Seret file ke sini · MP4, MP3, M4A, WAV · maks 40 MB','Drag file here · MP4, MP3, M4A, WAV · max 40 MB'],
 ['Pilih bagian beat','Pick a beat section'],
 ['Durasi potongan','Clip length'],
 ['Rekomendasi beat terbaik','Best beat picks'],
 ['15 dtk','15 sec'],
 ['20 dtk','20 sec'],
 ['30 dtk','30 sec'],
 ['Mulai (mm:ss)','Start (mm:ss)'],
 ['Selesai (mm:ss)','End (mm:ss)'],
 ['Putar bagian','Play clip'],
 ['Tema','Theme'],
 ['Acak tema','Random theme'],
 ['Pilih tema editor','Choose editor theme'],
 ['Efek animasi','Animation effects'],
 ['Semua aktif','All on'],
 ['Matikan semua','All off'],
 ['Jedag-jedug','Beat punch'],
 ['Lampu disko','Disco beams'],
 ['Orb bokeh','Bokeh orbs'],
 ['Blur DOF','DOF blur'],
 ['Pop-up & partikel','Pop-up & particles'],
 ['Popup & diagnostik','Popup & diagnostics'],
 ['Terminal akhir','End terminal'],
 ['Nama tab','Tab name'],
 ['Buat Video','Create Video'],
 ['Progres render','Render progress'],
 ['Lirik otomatis diekstrak dari menit terpilih saat video dibuat. Render berjalan di device kamu.','Lyrics are auto-extracted from the selected clip when creating the video. Rendering runs on your device.'],
 // Web2Apk
 ['Convert website jadi APK Android','Convert a website into an Android APK'],
 ['Icon (opsional)','Icon (optional)'],
 ['Pilih atau drop icon','Choose or drop an icon'],
 ['PNG atau JPG · maks 2 MB','PNG or JPG · max 2 MB'],
 ['Data app diproses oleh layanan pihak ketiga. Convert hanya website milikmu atau yang kamu punya izin.','App data is processed by a third-party service. Only convert websites you own or have permission to use.'],
 // Subdomain
 ['Buat alamat nama.resumi.web.id','Create a name.resumi.web.id address'],
 ['Nama subdomain','Subdomain name'],
 ['Tipe record','Record type'],
 ['A (alamat IP)','A (IP address)'],
 ['CNAME (domain)','CNAME (domain)'],
 ['192.0.2.1 atau example.com','192.0.2.1 or example.com'],
 ['Gratis, maksimal 10 subdomain per hari. Subdomain yang tidak aktif 7 hari berturut-turut akan dihapus otomatis, begitu juga penipuan dan phishing.','Free, up to 10 subdomains per day. Inactive subdomains are removed after 7 consecutive days, along with spam or phishing.'],
 // Downloader
 ['Download video dan audio dari social media','Download video and audio from social media'],
 ['Link diproses oleh layanan pihak ketiga. Download hanya konten milikmu atau yang kamu punya izin.','Links are processed by a third-party service. Only download content you own or have permission to use.'],
 // Dynamic short status strings
 ['Menganalisis beat & vokal…','Analyzing beat & vocals…'],
 ['File siap. Pilih bagian beat di atas lalu buat video.','File ready. Pick a beat section above, then create video.'],
 ['File gagal dianalisis. Coba MP3, WAV, atau MP4 lain.','Could not analyze file. Try another MP3, WAV, or MP4.'],
 ['File maksimal 40 MB.','File must be 40 MB or smaller.'],
 ['Pilih file MP4/MP3 dulu.','Choose an MP4/MP3 file first.'],
 ['Tunggu analisis beat selesai dulu.','Wait for beat analysis to finish first.'],
 ['Beat belum terdeteksi. Atur menit mulai & selesai manual.','No beats detected yet. Set start & end manually.'],
 ['Beat terbaik','Best beat'],
 ['Bagian #','Part #'],
 ['Intro / Awal','Intro / Start'],
 ['Full lagu','Full song'],
 ['Perekaman gagal.','Recording failed.'],
 ['Render gagal.','Render failed.'],
 ['Render batal karena halaman ditinggalkan. Coba lagi tanpa pindah aplikasi.','Render cancelled because you left the page. Try again without switching apps.'],
 ['Mesin 3D belum termuat. Cek koneksi lalu muat ulang halaman.','3D engine not loaded. Check your connection and reload.'],
 ['Browser ini belum bisa merekam video. Pakai Chrome atau Safari terbaru.','This browser cannot record video yet. Use the latest Chrome or Safari.']
];

var EN_MAP=Object.create(null),ID_MAP=Object.create(null);
PAIRS.forEach(function(p){
 var idTxt=p[0],enTxt=p[1];
 EN_MAP[idTxt]=enTxt;
 if(!ID_MAP[enTxt])ID_MAP[enTxt]=idTxt;
});

function getLang(){
 try{var v=localStorage.getItem(KEY);if(v==='id'||v==='en')return v}catch(e){}
 return'en';
}
function trText(s,lang){
 if(!s)return s;
 var lead=/^\s*/.exec(s)[0],trail=/\s*$/.exec(s)[0],core=s.trim();
 if(!core)return s;
 var map=lang==='en'?EN_MAP:ID_MAP;
 if(map[core])return lead+map[core]+trail;
 // Dynamic templates
 if(lang==='en'){
  if(/^Durasi /.test(core))return lead+core.replace('Durasi ','Duration ').replace(' beat terdeteksi',' beats detected').replace(' titik vokal',' vocal cues')+trail;
  if(/^Tema diacak: /.test(core))return lead+core.replace('Tema diacak: ','Random theme: ')+trail;
  if(/^Tema neon acak dibuat /.test(core))return lead+core.replace('Tema neon acak dibuat ','Random neon theme created ')+trail;
  if(/^Mengekstrak lirik otomatis dari /.test(core))return lead+core.replace('Mengekstrak lirik otomatis dari ','Auto-extracting lyrics from ')+trail;
  if(/^Merekam bagian /.test(core))return lead+core.replace('Merekam bagian ','Recording clip ').replace('Biarkan layar tetap terbuka…','Keep this screen open…')+trail;
  if(/^Video siap · /.test(core))return lead+core.replace('Video siap · ','Video ready · ')+trail;
  if(/^Pilih alat/.test(core))return lead+'Choose tool'+trail;
  if(/^HD Foto$/.test(core))return lead+'HD Photo'+trail;
 }else{
  if(/^Duration /.test(core))return lead+core.replace('Duration ','Durasi ').replace(' beats detected',' beat terdeteksi').replace(' vocal cues',' titik vokal')+trail;
  if(/^Random theme: /.test(core))return lead+core.replace('Random theme: ','Tema diacak: ')+trail;
  if(/^Random neon theme created /.test(core))return lead+core.replace('Random neon theme created ','Tema neon acak dibuat ')+trail;
  if(/^Auto-extracting lyrics from /.test(core))return lead+core.replace('Auto-extracting lyrics from ','Mengekstrak lirik otomatis dari ')+trail;
  if(/^Recording clip /.test(core))return lead+core.replace('Recording clip ','Merekam bagian ').replace('Keep this screen open…','Biarkan layar tetap terbuka…')+trail;
  if(/^Video ready · /.test(core))return lead+core.replace('Video ready · ','Video siap · ')+trail;
  if(/^HD Photo$/.test(core))return lead+'HD Foto'+trail;
 }
 return s;
}

var applying=false;
function applyNode(root,lang){
 if(!root)return;
 applying=true;
 try{
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
   acceptNode:function(n){
    var p=n.parentElement;
    if(!p||p.tagName==='SCRIPT'||p.tagName==='STYLE'||p.closest('.lang-btn'))return NodeFilter.FILTER_REJECT;
    return n.nodeValue&&n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;
   }
  });
  var n;while((n=w.nextNode())){
   var next=trText(n.nodeValue,lang);
   if(next!==n.nodeValue)n.nodeValue=next;
  }
  var els=root.querySelectorAll?root.querySelectorAll('[placeholder],[aria-label],[title]'):[];
  els.forEach(function(el){
   ['placeholder','aria-label','title'].forEach(function(attr){
    var v=el.getAttribute(attr);
    if(v){var nv=trText(v,lang);if(nv!==v)el.setAttribute(attr,nv)}
   });
  });
 }finally{applying=false}
}

function syncButtons(lang){
 var btns=document.querySelectorAll('#lang,#intro-lang');
 btns.forEach(function(b){
  b.setAttribute('aria-pressed',lang==='id'?'true':'false');
  b.setAttribute('aria-label',lang==='en'?'Switch language to Indonesian':'Ganti bahasa ke English');
  b.title=lang==='en'?'ENG → IND':'IND → ENG';
 });
 var sw=document.getElementById('setting-lang');
 if(sw)sw.checked=lang==='id';
}

function setLang(lang){
 lang=lang==='id'?'id':'en';
 document.documentElement.dataset.lang=lang;
 document.documentElement.lang=lang;
 try{localStorage.setItem(KEY,lang)}catch(e){}
 applyNode(document.body,lang);
 syncButtons(lang);
 document.dispatchEvent(new CustomEvent('rt-lang-change',{detail:{lang:lang}}));
}

function toggle(){setLang(getLang()==='en'?'id':'en')}

window.rtLang={
 get:getLang,
 set:setLang,
 toggle:toggle,
 t:function(s){return trText(s,getLang())},
 typewriter:function(){
  return getLang()==='en'
   ?['All-in-one digital tools','HD Photo, AM Prem, and Lyric Motion','Simple, right from your browser','One page, many features']
   :['All-in-one digital tools','HD Foto, AM Prem, dan Lyric Motion','Simple, langsung dari browser','One page, banyak fungsi'];
 }
};

function init(){
 var lang=getLang();
 document.documentElement.dataset.lang=lang;
 document.documentElement.lang=lang;
 applyNode(document.body,lang);
 syncButtons(lang);
 ['lang','intro-lang'].forEach(function(id){
  var b=document.getElementById(id);
  if(b)b.addEventListener('click',function(e){e.stopPropagation();toggle()});
 });
 var sw=document.getElementById('setting-lang');
 if(sw)sw.addEventListener('change',function(){setLang(this.checked?'id':'en')});
 // Keep dynamic status/list text translated
 var mo=new MutationObserver(function(muts){
  if(applying)return;
  var cur=getLang();
  muts.forEach(function(m){
   if(m.type==='characterData'&&m.target.nodeValue){
    var nt=trText(m.target.nodeValue,cur);
    if(nt!==m.target.nodeValue){applying=true;m.target.nodeValue=nt;applying=false}
   }else if(m.addedNodes&&m.addedNodes.length){
    m.addedNodes.forEach(function(node){
     if(node.nodeType===3){
      var nt=trText(node.nodeValue,cur);
      if(nt!==node.nodeValue){applying=true;node.nodeValue=nt;applying=false}
     }else if(node.nodeType===1){
      applyNode(node,cur);
     }
    });
   }
  });
 });
 mo.observe(document.body,{childList:true,characterData:true,subtree:true});
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
