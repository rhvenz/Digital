/* Resumi Tools i18n: ENG (default) / IND full-site bidirectional toggle. */
(function(){
var KEY='rt-lang';
var PAIRS=[
 // Loading bar & intro
 ['Membaca data…','Reading data…'],
 ['Menyiapkan tampilan…','Preparing view…'],
 ['Membuka Home…','Opening Home…'],
 ['Membuka Beranda…','Opening Home…'],
 ['Menyusun menu…','Building menu…'],
 ['Membaca tools…','Loading tools…'],
 ['Menyiapkan fitur…','Preparing features…'],
 ['Membuka Support…','Opening Support…'],
 ['Membuka Bantuan…','Opening Support…'],
 ['Menyiapkan bantuan…','Preparing help…'],
 ['Membaca foto…','Reading photo…'],
 ['Menyiapkan halaman…','Preparing page…'],
 ['Menyiapkan hasil…','Preparing result…'],
 ['RUANG DIGITAL PRIBADI ANDA','YOUR PERSONAL DIGITAL SPACE'],
 ['Satu ruang untuk mengakses berbagai alat digital langsung dari browser.','One space to access digital tools right from your browser.'],
 ['Bagian website','Site sections'],
 ['01\u00a0 Beranda','01\u00a0 Home'],
 ['02\u00a0 Alat','02\u00a0 Tools'],
 ['03\u00a0 Bantuan','03\u00a0 Support'],
 ['Buka','Open'],
 ['Ketuk untuk menjelajah','Tap to explore'],
 ['DIRANCANG AGAR TETAP SEDERHANA','DESIGNED TO KEEP THINGS SIMPLE'],
 ['KURANGI GULIR · LEBIH BANYAK AKSI','SCROLL LESS · DO MORE'],
 ['Ganti tema terang atau gelap','Switch light or dark theme'],
 ['Ganti bahasa ke English','Switch language to Indonesian'],
 // Header, notifications, settings, nav
 ['Resumi Tools — Beranda','Resumi Tools — Home'],
 ['Beranda','Home'],
 ['Alat','Tools'],
 ['Cari, putar, dan unduh MP3','Search, play, and download MP3'],
 ['Unduh MP3','Download MP3'],
 ['Mengambil MP3…','Getting MP3…'],
 ['MP3 tidak tersedia. Coba judul lain.','MP3 unavailable. Try another title.'],
 ['MP3 siap diunduh.','MP3 is ready to download.'],
 ['Judul lagu atau artis','Song title or artist'],
 ['Judul video atau lagu','Video or song title'],
 ['Cari dan putar','Search and play'],
 ['Pencarianmu dikirim ke layanan pihak ketiga.','Your search is sent to a third-party service.'],
 ['Mencari…','Searching…'],
 ['Tidak ditemukan. Coba judul lain.','Nothing found. Try another title.'],
 ['Tidak bisa menghubungi server. Coba lagi.','Cannot reach the server. Please try again.'],
 ['7 alat','7 tools'],
 ['3 alat','3 tools'],
 ['Fitur','Feature'],
 ['Bantuan','Support'],
 ['Pusat notifikasi','Notification center'],
 ['Notifikasi','Notifications'],
 ['Pemberitahuan','Notification'],
 ['PEMBARUAN','UPDATES'],
 ['Tandai dibaca','Mark as read'],
 ['Hapus semua','Clear all'],
 ['Belum ada notifikasi.','No notifications yet.'],
 ['Pengaturan cepat','Quick settings'],
 ['Pengaturan Cepat','Quick Settings'],
 ['Pengaturan','Settings'],
 ['Tutup pengaturan','Close settings'],
 ['PREFERENSI','PREFERENCES'],
 ['Bahasa','Language'],
 ['Ubah tampilan antarmuka antara English dan Indonesia.','Switch interface between English and Indonesian.'],
 ['Mode gelap','Dark mode'],
 ['Ganti antara mode terang dan gelap.','Switch between light and dark mode.'],
 ['Kurangi gerakan','Reduce motion'],
 ['Gunakan animasi yang lebih sederhana.','Use simpler animations.'],
 ['Selesai','Done'],
 ['Navigasi utama','Main navigation'],
 // Home
 ['PUSAT PRIBADI · SIAP DIJELAJAHI','PERSONAL HUB · READY TO EXPLORE'],
 ['Pusat pribadi','Personal hub'],
 ['Alat utama','Main tools'],
 ['Menu bantuan','Support menu'],
 ['Ringkasan fitur','Feature summary'],
 ['Alat dan bantuan','Tools and support'],
 ['Resumi Tools menghadirkan berbagai alat digital sederhana yang bisa langsung dipakai dari browser.','Resumi Tools brings simple digital tools you can use straight from your browser.'],
 ['Jelajahi Alat','Explore Tools'],
 ['Pusat Bantuan','Support Center'],
 ['Pencarian cepat','Quick search'],
 ['Cari alat…','Search tools…'],
 ['Cari alat','Search tools'],
 ['Ketik nama fitur untuk akses cepat.','Type a feature name for quick access.'],
 ['Tidak ketemu','No results'],
 ['Coba kata lain, misalnya "foto" atau "AM Prem".','Try another keyword, like "photo" or "AM Prem".'],
 ['Panduan dan bantuan melalui Telegram.','Guides and help via Telegram.'],
 ['Buka bantuan','Open support'],
 ['HD Foto, AM Prem, Web2Apk, Subdomain, Downloader, Spoti Play, dan YT Play.','HD Photo, AM Prem, Web2Apk, Subdomain, Downloader, Spoti Play, and YT Play.'],
 ['Buka alat','Open tools'],
 ['Ringkasan penggunaan','Usage summary'],
 ['RUANG KERJA ANDA','YOUR WORKSPACE'],
 ['Ringkasan Aktivitas','Activity Summary'],
 ['Statistik penggunaan tersimpan di perangkat ini.','Usage stats are saved on this device.'],
 ['Lokal','Local'],
 ['Alat dipakai','Tools used'],
 ['Unduhan','Downloads'],
 ['Alat favorit','Favorite tools'],
 // Support
 ['Butuh bantuan? Temukan panduan, jawaban, dan kontak resmi Resumi Tools di sini.','Need help? Find guides, answers, and official Resumi Tools contact here.'],
 ['Tautan belum ditambahkan','Link not added yet'],
 ['Segera','Soon'],
 ['Buka Telegram','Open Telegram'],
 ['PUSAT BANTUAN','HELP CENTER'],
 ['Jawaban singkat untuk pertanyaan umum seputar website.','Quick answers to common questions about the site.'],
 ['Bagaimana cara menggunakan alatnya?','How do I use the tools?'],
 ['Buka menu Alat, pilih fitur, masukkan file sesuai petunjuk, lalu jalankan dan unduh hasilnya.','Open Tools, pick a feature, add your file, run it, and download the result.'],
 ['Mengapa proses alat gagal?','Why did a tool fail?'],
 ['Periksa koneksi internet, format dan ukuran file, lalu coba kembali. Jika masih bermasalah, hubungi kontak resmi dengan menyertakan nama fitur dan pesan error.','Check your internet connection, file format, and file size, then try again. If it still fails, message official support with the feature name and error text.'],
 ['KONTAK & MASUKAN','CONTACT & FEEDBACK'],
 ['Kontak & Laporan','Contact & Report'],
 ['Kirim pertanyaan, laporan kendala, atau saran fitur.','Send questions, bug reports, or feature ideas.'],
 ['Hubungi via Telegram ↗','Contact via Telegram ↗'],
 ['Saat melapor, sertakan nama fitur, perangkat atau browser, dan tangkapan layar kendala. Jangan kirim kata sandi atau data pribadi rahasia.','Include the feature name, device or browser, and a screenshot of the issue. Never send passwords or private credentials.'],
 // Tools index & workspace
 ['Gunakan HD Foto, AM Prem, Web2Apk, dan Subdomain di Alat, serta Downloader di Unduh.','Use HD Photo, AM Prem, Web2Apk, and Subdomain in Tools, plus Downloader in Download.'],
 ['★ Favorit','★ Favorite'],
 ['Favorit','Favorite'],
 ['AKSES CEPAT','QUICK ACCESS'],
 ['Alat Favorit','Favorite Tools'],
 ['Belum ada favorit. Ketuk ★ pada alat untuk menyimpan.','No favorites yet. Tap ★ on a tool to save it.'],
 ['Dihapus dari favorit','Removed from favorites'],
 ['Ditambahkan ke favorit','Added to favorites'],
 ['Belum ada alat favorit','No favorite tools yet'],
 ['Berjalan di perangkat kamu','Runs on your device'],
 ['5 alat','5 tools'],
 ['4 alat','4 tools'],
 ['1 alat','1 tool'],
 ['Pilih alat','Choose tool'],
 ['Masukkan file','Input file'],
 ['Dapatkan hasil','Get result'],
 ['Kategori alat','Tool categories'],
 ['Alat dalam kategori','Tools in category'],
 ['Unduh','Download'],
 ['Pilih kategori untuk melihat daftar fitur.','Pick a category to see the tools.'],
 ['Kategori dipilih. Pilih salah satu fitur.','Category selected. Pick a feature.'],
 ['Tidak ada alat yang cocok.','No matching tools.'],
 ['TERBARU','RECENT'],
 ['Aktivitas Terbaru','Recent Activity'],
 ['Bersihkan','Clear'],
 ['Belum ada aktivitas. Coba salah satu alat di atas.','No activity yet. Try a tool above.'],
 ['Aktivitas terbaru dihapus','Recent activity cleared'],
 ['FILE ANDA','YOUR FILES'],
 ['Riwayat Unduhan','Download History'],
 ['Hapus riwayat','Clear history'],
 ['Belum ada unduhan yang tercatat.','No downloads recorded yet.'],
 ['Riwayat unduhan dihapus','Download history cleared'],
 ['Tersalin','Copied'],
 ['Gagal menyalin','Copy failed'],
 ['Unduhan gagal','Download failed'],
 // Feature names
 ['HD Foto','HD Photo'],
 ['APK Web2Apk','Web2Apk APK'],
 // HD Photo
 ['Tingkatkan resolusi dan ketajaman foto','Upscale photo resolution and sharpness'],
 ['RUANG KERJA GAMBAR','IMAGE WORKSPACE'],
 ['Atur foto, periksa detail file, lalu bandingkan hasil sebelum mengunduh.','Adjust your photo, check file details, and compare before downloading.'],
 ['Foto yang dipilih','Selected photo'],
 ['Pilih atau seret foto','Choose or drop a photo'],
 ['Pilih foto dari galeri atau file manager','Choose a photo from your gallery or files'],
 ['Pilih foto dulu dari galeri atau file manager.','Choose a photo first from your gallery or files.'],
 ['Atau seret ke sini, atau tempel dengan Ctrl+V · JPG, PNG, WEBP · maks 15 MB','Drag here or paste with Ctrl+V · JPG, PNG, WEBP · max 15 MB'],
 ['Dimensi','Dimensions'],
 ['Ukuran','Size'],
 ['Skala','Scale'],
 ['Skala pembesaran','Upscale factor'],
 ['Ketajaman','Sharpness'],
 ['Kurangi noise dan bintik','Reduce noise and grain'],
 ['Jadikan HD','Make it HD'],
 ['Memproses','Processing'],
 ['Memproses…','Processing…'],
 ['RUANG KERJA HASIL','RESULT WORKSPACE'],
 ['Perbandingan hasil','Result comparison'],
 ['HD siap','HD ready'],
 ['Sesudah','After'],
 ['Sebelum','Before'],
 ['Foto hasil HD','HD result photo'],
 ['Foto asli','Original photo'],
 ['Geser untuk membandingkan sebelum dan sesudah','Drag to compare before and after'],
 ['Unduh foto HD','Download HD photo'],
 ['Foto lain','Another photo'],
 ['Privasi terjaga: foto diproses di perangkat kamu, tanpa unggah.','Private: photos are processed on your device with no upload.'],
 ['File harus berupa gambar (JPG, PNG, atau WEBP).','File must be an image (JPG, PNG, or WEBP).'],
 ['Format foto ini tidak bisa dibaca browser. Coba JPG, PNG, atau WEBP.','This photo format cannot be read by the browser. Try JPG, PNG, or WEBP.'],
 ['Foto ini sudah terlalu besar untuk diperbesar di browser ini.','This photo is already too large to upscale in this browser.'],
 ['Foto terlalu besar untuk disimpan. Coba skala lebih kecil.','Photo is too large to save. Try a smaller scale.'],
 ['Browser kehabisan memori saat memproses. Coba skala lebih kecil atau foto yang lebih kecil.','Browser ran out of memory while processing. Try a smaller scale or smaller photo.'],
 ['Mengurangi noise…','Reducing noise…'],
 ['Meningkatkan resolusi foto…','Upscaling photo…'],
 ['Menajamkan detail…','Sharpening details…'],
 ['Selesai. Geser garis untuk membandingkan.','Done. Drag the slider to compare.'],
 ['Foto ditambahkan','Photo added'],
 ['File siap diproses di Ruang Kerja Gambar.','File is ready to process in Image Workspace.'],
 ['HD Foto selesai','HD Photo done'],
 ['Foto sudah diproses dan siap diunduh.','Photo has been processed and is ready to download.'],
 ['HD Foto gagal','HD Photo failed'],
 // AM Prem
 ['Kirim tautan ajaib dan verifikasi aktivasi Alight Motion Premium','Send a magic link and verify Alight Motion Premium activation'],
 ['Kirim Magic Link','Send Magic Link'],
 ['Masukkan email akun Alight Motion untuk meminta tautan verifikasi.','Enter your Alight Motion account email to request a verification link.'],
 ['Email akun','Account email'],
 ['nama@email.com','you@email.com'],
 ['Verifikasi Magic Link','Verify Magic Link'],
 ['Buka email resmi Alight Motion, lalu salin tautan verifikasi lengkap.','Open the official Alight Motion email and copy the full verification link.'],
 ['Magic link dari email resmi','Magic link from official email'],
 ['Saya pemilik akun atau mendapat izin dari pemilik akun. Saya memahami Magic Link adalah kredensial login sementara dan akan dikirim ke API SatriaM untuk diverifikasi.','I own this account or have permission from the owner. I understand the Magic Link is a temporary login credential sent to the SatriaM API for verification.'],
 ['Verifikasi & Aktivasi','Verify & Activate'],
 ['Data akun diproses oleh layanan pihak ketiga. Gunakan hanya akun milikmu atau yang kamu punya izin.','Account data is processed by a third-party service. Only use accounts you own or have permission to access.'],
 ['Mengirim…','Sending…'],
 ['Memverifikasi…','Verifying…'],
 ['Menghubungi layanan API…','Contacting API service…'],
 ['Masukkan alamat email yang valid.','Enter a valid email address.'],
 ['Permintaan berhasil dikirim. Periksa kotak masuk dan folder spam.','Request sent successfully. Check your inbox and spam folder.'],
 ['Permintaan magic link berhasil dikirim. Periksa email akunmu.','Magic link request sent. Check your account email.'],
 ['Permintaan melewati batas waktu. Coba lagi.','Request timed out. Please try again.'],
 ['Gagal mengirim magic link.','Failed to send magic link.'],
 ['AM Prem gagal','AM Prem failed'],
 ['Masukkan email akun yang valid terlebih dahulu.','Enter a valid account email first.'],
 ['Konfirmasi izin pemilik akun terlebih dahulu.','Confirm account owner permission first.'],
 ['URL Magic Link tidak valid. Salin URL HTTPS lengkap dari email resmi Alight Motion, bukan hanya potongan apiKey/oobCode.','Invalid Magic Link URL. Copy the full HTTPS URL from the official Alight Motion email, not just the apiKey/oobCode fragment.'],
 ['Memverifikasi tautan. Jangan tutup halaman…','Verifying link. Do not close this page…'],
 ['Premium aktif','Premium active'],
 ['Verifikasi berhasil','Verification successful'],
 ['Paket','Plan'],
 ['Berlaku hingga','Valid until'],
 ['Proses verifikasi selesai.','Verification complete.'],
 ['Verifikasi melewati batas waktu. Periksa status akun sebelum mencoba ulang.','Verification timed out. Check your account status before retrying.'],
 ['Verifikasi gagal.','Verification failed.'],
 ['Verifikasi AM Prem gagal','AM Prem verification failed'],
 // Web2Apk
 ['Ubah website menjadi APK Android','Convert a website into an Android APK'],
 ['URL Website','Website URL'],
 ['Nama aplikasi','App name'],
 ['Aplikasi Saya','My App'],
 ['Nama paket','Package name'],
 ['Ikon (opsional)','Icon (optional)'],
 ['Ikon yang dipilih','Selected icon'],
 ['Pilih atau seret ikon','Choose or drop an icon'],
 ['Ketuk untuk ganti ikon','Tap to change icon'],
 ['PNG atau JPG · maks 2 MB','PNG or JPG · max 2 MB'],
 ['File harus PNG/JPG, maks 2 MB','File must be PNG/JPG, max 2 MB'],
 ['Buat APK','Build APK'],
 ['Membuat…','Building…'],
 ['Membuat APK…','Building APK…'],
 ['Progres pembuatan','Build progress'],
 ['Unduh APK','Download APK'],
 ['Data aplikasi diproses oleh layanan pihak ketiga. Ubah hanya website milikmu atau yang kamu punya izin.','App data is processed by a third-party service. Only convert websites you own or have permission to use.'],
 ['Menyiapkan data…','Preparing data…'],
 ['Build gagal. Coba lagi.','Build failed. Please try again.'],
 ['Masukkan URL yang valid (https://…).','Enter a valid URL (https://…).'],
 ['Nama aplikasi wajib diisi.','App name is required.'],
 ['Format package name: com.example.myapp (huruf kecil).','Package name format: com.example.myapp (lowercase).'],
 ['Ikon maksimal 2 MB.','Icon must be 2 MB or smaller.'],
 ['Selesai. APK siap diunduh.','Done. APK is ready to download.'],
 ['Build terlalu lama. Coba lagi nanti.','Build took too long. Please try again later.'],
 ['Tidak bisa menghubungi server. Coba lagi.','Could not reach the server. Please try again.'],
 // Subdomain
 ['Buat alamat nama.resumi.web.id','Create a name.resumi.web.id address'],
 ['Nama subdomain','Subdomain name'],
 ['Tipe record','Record type'],
 ['A (alamat IP)','A (IP address)'],
 ['CNAME (domain)','CNAME (domain)'],
 ['192.0.2.1 atau example.com','192.0.2.1 or example.com'],
 ['Buat Subdomain','Create Subdomain'],
 ['Progres subdomain','Subdomain progress'],
 ['Gratis, maksimal 10 subdomain per hari. Subdomain yang tidak aktif 7 hari berturut-turut akan dihapus otomatis, begitu juga penipuan dan phishing.','Free, up to 10 subdomains per day. Inactive subdomains are removed after 7 consecutive days, along with spam or phishing.'],
 ['Isi semua kolom.','Fill in all fields.'],
 ['Mengecek nama…','Checking name…'],
 ['Membuat record DNS…','Creating DNS record…'],
 ['Function belum ter-deploy.','Function is not deployed yet.'],
 // Downloader
 ['Unduh video dan audio dari media sosial','Download video and audio from social media'],
 ['Tautan','Link'],
 ['Ambil Media','Get Media'],
 ['Progres unduhan','Download progress'],
 ['Tautan diproses oleh layanan pihak ketiga. Unduh hanya konten milikmu atau yang kamu punya izin.','Links are processed by a third-party service. Only download content you own or have permission to use.'],
 ['Media tidak ditemukan. Cek link-nya lalu coba lagi.','Media not found. Check the link and try again.'],
 ['Masukkan link yang valid (https://…).','Enter a valid link (https://…).'],
 ['Mengecek link…','Checking link…'],
 ['Mengambil media…','Fetching media…'],
 ['Selesai. Pilih format untuk mengunduh.','Done. Choose a format to download.'],
 ['Selesai','Done'],
 // Backend API error messages (Indonesian -> English)
 ['Method tidak diizinkan.','Method not allowed.'],
 ['Request tidak valid.','Invalid request.'],
 ['Payload JSON tidak valid.','Invalid JSON payload.'],
 ['Email tidak valid.','Invalid email.'],
 ['Fitur belum dikonfigurasi di server.','Feature is not configured on the server yet.'],
 ['Nama 3-32 karakter: huruf, angka, atau tanda hubung.','Name must be 3–32 characters: letters, numbers, or hyphens.'],
 ['Nama itu tidak boleh dipakai.','That name cannot be used.'],
 ['Pilih tipe A atau CNAME.','Choose type A or CNAME.'],
 ['Masukkan IPv4 publik yang valid.','Enter a valid public IPv4 address.'],
 ['Target CNAME harus domain, tanpa https://','CNAME target must be a domain without https://'],
 ['Cloudflare menolak akses. Cek token dan Zone ID.','Cloudflare denied access. Check token and Zone ID.'],
 ['Subdomain sudah dipakai.','Subdomain is already taken.'],
 ['Batas 10 subdomain per hari. Coba lagi besok.','Limit of 10 subdomains per day reached. Try again tomorrow.'],
 ['Kuota hari ini habis. Coba lagi besok.','Daily quota reached. Try again tomorrow.'],
 ['Kuota subdomain sudah penuh.','Subdomain quota is full.'],
 ['Gagal membuat subdomain. Coba lagi.','Failed to create subdomain. Please try again.'],
 ['Server DNS tidak merespons. Coba lagi.','DNS server did not respond. Please try again.'],
 ['Respons server build tidak valid.','Invalid build server response.'],
 ['Server build terlalu lama merespons. Coba lagi.','Build server took too long to respond. Please try again.'],
 ['Tidak dapat terhubung ke server build.','Could not connect to the build server.'],
 ['URL tidak valid.','Invalid URL.'],
 ['Respons server media tidak valid.','Invalid media server response.'],
 ['Server media melewati batas waktu.','Media server timed out.'],
 ['Tidak dapat terhubung ke server media.','Could not connect to the media server.'],
 ['Respons penyedia API tidak valid.','Invalid API provider response.'],
 ['Penyedia API menolak permintaan.','API provider rejected the request.'],
 ['Penyedia API melewati batas waktu.','API provider timed out.'],
 ['Tidak dapat terhubung ke penyedia API.','Could not connect to the API provider.'],
 ['Aksi tidak dikenal.','Unknown action.']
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

 if(lang==='en'){
  if(/^Fitur (.+) siap digunakan\.$/.test(core))return lead+'Feature ready: '+core.replace(/^Fitur (.+) siap digunakan\.$/,'$1').replace(/^HD Foto$/,'HD Photo')+'.'+trail;
  if(/^(\d+) fitur ditemukan\.$/.test(core))return lead+core.replace(/^(\d+) fitur ditemukan\.$/,'$1 features found.')+trail;
  if(/^Hapus dari favorit: (.+)$/.test(core))return lead+'Remove from favorites: '+core.replace(/^Hapus dari favorit: /,'').replace(/^HD Foto$/,'HD Photo')+trail;
  if(/^Tambahkan ke favorit: (.+)$/.test(core))return lead+'Add to favorites: '+core.replace(/^Tambahkan ke favorit: /,'').replace(/^HD Foto$/,'HD Photo')+trail;
  if(/^Pusat notifikasi, (\d+) belum dibaca$/.test(core))return lead+core.replace(/^Pusat notifikasi, (\d+) belum dibaca$/,'Notification center, $1 unread')+trail;
  if(/^Perkiraan hasil: /.test(core))return lead+core.replace('Perkiraan hasil: ','Estimated output: ').replace(' (skala disesuaikan ke ',' (scale adjusted to ').replace(' karena batas memori browser)',' due to browser memory limit)')+trail;
  if(/^Ukuran file maksimal /.test(core))return lead+core.replace('Ukuran file maksimal ','Maximum file size is ').replace('File ini ','This file is ')+trail;
  if(/ · ketuk untuk ganti$/.test(core))return lead+core.replace(/ · ketuk untuk ganti$/,' · tap to change')+trail;
  if(/ detik$/.test(core))return lead+core.replace(/ detik$/,' sec')+trail;
  if(/^Unduh (Video|Audio|Gambar)/.test(core))return lead+core.replace(/^Unduh Video/,'Download Video').replace(/^Unduh Audio/,'Download Audio').replace(/^Unduh Gambar/,'Download Image')+trail;
  if(/^Selesai\. (\S+) → (.+)$/.test(core))return lead+core.replace(/^Selesai\./,'Done.')+trail;
 }else{
  if(/^Feature ready: (.+)\.$/.test(core))return lead+'Fitur '+core.replace(/^Feature ready: (.+)\.$/,'$1').replace(/^HD Photo$/,'HD Foto')+' siap digunakan.'+trail;
  if(/^(\d+) features? found\.$/.test(core))return lead+core.replace(/^(\d+) features? found\.$/,'$1 fitur ditemukan.')+trail;
  if(/^Remove from favorites: (.+)$/.test(core))return lead+'Hapus dari favorit: '+core.replace(/^Remove from favorites: /,'').replace(/^HD Photo$/,'HD Foto')+trail;
  if(/^Add to favorites: (.+)$/.test(core))return lead+'Tambahkan ke favorit: '+core.replace(/^Add to favorites: /,'').replace(/^HD Photo$/,'HD Foto')+trail;
  if(/^Notification center, (\d+) unread$/.test(core))return lead+core.replace(/^Notification center, (\d+) unread$/,'Pusat notifikasi, $1 belum dibaca')+trail;
  if(/^Estimated output: /.test(core))return lead+core.replace('Estimated output: ','Perkiraan hasil: ').replace(' (scale adjusted to ',' (skala disesuaikan ke ').replace(' due to browser memory limit)',' karena batas memori browser)')+trail;
  if(/^Maximum file size is /.test(core))return lead+core.replace('Maximum file size is ','Ukuran file maksimal ').replace('This file is ','File ini ')+trail;
  if(/ · tap to change$/.test(core))return lead+core.replace(/ · tap to change$/,' · ketuk untuk ganti')+trail;
  if(/ sec$/.test(core))return lead+core.replace(/ sec$/,' detik')+trail;
  if(/^Download (Video|Audio|Image)/.test(core))return lead+core.replace(/^Download Video/,'Unduh Video').replace(/^Download Audio/,'Unduh Audio').replace(/^Download Image/,'Unduh Gambar')+trail;
  if(/^Done\. (\S+) → (.+)$/.test(core))return lead+core.replace(/^Done\./,'Selesai.')+trail;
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
    if(!p||p.tagName==='SCRIPT'||p.tagName==='STYLE'||p.closest('.lang-btn,.brand'))return NodeFilter.FILTER_REJECT;
    return n.nodeValue&&n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;
   }
  });
  var n;while((n=w.nextNode())){
   var next=trText(n.nodeValue,lang);
   if(next!==n.nodeValue)n.nodeValue=next;
  }
  var els=root.querySelectorAll?root.querySelectorAll('[placeholder],[aria-label],[title]'):[];
  els.forEach(function(el){
   if(el.closest('.lang-btn'))return;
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
   ?['All-in-one digital tools','HD Photo, AM Prem, Web2Apk, and Subdomain','Simple, right from your browser','One page, many features']
   :['Alat digital serba ada','HD Foto, AM Prem, Web2Apk, dan Subdomain','Sederhana, langsung dari browser','Satu halaman, banyak fitur'];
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
