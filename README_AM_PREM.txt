AM PREMIUM — DEPLOYMENT NOTE

Fitur AM Premium menggunakan Netlify Function sebagai proxy:
  netlify/functions/am-prem.js

Tidak perlu npm install atau npm start. Deploy seluruh folder project ke Netlify; pastikan folder netlify/functions ikut terunggah. Netlify akan otomatis mendeteksi function tersebut.

Frontend memanggil /.netlify/functions/am-prem. Function meneruskan permintaan ke endpoint SatriaM dan TIDAK mengembalikan idToken ke browser. Magic link tidak disimpan di localStorage/sessionStorage.

Catatan: koneksi langsung ke penyedia API belum dapat diuji dari lingkungan build ini. Setelah deploy, uji fitur pada domain Netlify. Jika muncul error CORS di browser, cek konfigurasi CORS pada penyedia API untuk domain Netlify; proxy server-to-server biasanya tidak bergantung pada CORS browser.
