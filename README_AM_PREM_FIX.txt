AM PREMIUM — IMPLEMENTASI SESUAI ALUR SCRAPER

Perubahan v12:
1. Alur tetap dua tahap: send-link lalu verify-link.
2. Verifikasi mengirim properti { email, magicLink } sesuai scraper.
3. Magic Link lengkap diteruskan apa adanya; tidak di-decode, dinormalisasi, atau dibangun ulang.
4. Potongan query ter-encode seperti apiKey%3D... ditolak di frontend karena bukan URL lengkap, sesuai kontrak scraper yang meminta URL diawali https://.
5. Header request disamakan dengan scraper: User-Agent, Accept-Language, Content-Type, Origin, dan Referer.
6. Timeout request diubah menjadi 15 detik.
7. Respons aman meneruskan uid, planName, validUntil, status, dan metadata non-token yang tersedia. Token autentikasi/provider lain tidak diteruskan ke browser.
8. Magic Link tidak disimpan ke localStorage, sessionStorage, cache, atau notifikasi.

Keamanan:
Magic Link adalah kredensial login sementara dan akan dikirim ke API SatriaM sebagaimana alur scraper. Gunakan hanya untuk akun sendiri atau akun yang pemiliknya memberi izin, setelah memastikan layanan API tersebut memang tepercaya. Jangan bagikan link atau screenshot yang menampilkan token.

Batas verifikasi:
Tidak ada request aktivasi nyata yang dijalankan saat membangun paket ini. Periksa log Netlify Function dan respons API setelah deployment.

Deployment:
Deploy ulang seluruh folder project termasuk netlify/functions/am-prem.js. Pastikan Function am-prem aktif di Netlify. Jika website memakai service worker, lakukan reload setelah cache v12 aktif.
