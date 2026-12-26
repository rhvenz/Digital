ZhenzHub — Sky Blue + Ice Blue theme

Perubahan:
- Seluruh halaman (welcome, Beranda, Tools, HD Foto, AM Prem, Support, notifikasi, pengaturan) memakai palet Sky Blue + Ice Blue, termasuk tema gelap.
- Latar hero Beranda diganti gradient sky-ice dengan teks putih.
- Ikon kartu Buka Support (headset) dan Buka Tools (slider) diperbarui.
- Di kategori Tools, saat kursor diarahkan (hover), tombol HD Foto dan AM Prem muncul. Di layar sentuh, tombol tetap muncul setelah kategori diketuk.

Perbaikan teknis:
- app.js: referensi elemen 'card' yang tidak ada diganti 'tcard'. Sebelumnya error null menghentikan seluruh script setelahnya (Tools, HD Foto, AM Prem, notifikasi, pengaturan).
- Fallback mask-reveal: semua elemen akan terbuka otomatis setelah 1,6 detik.
- Ruang scroll tambahan di bawah halaman Tools agar tombol fitur tidak tertutup navigasi bawah.
- Cache service worker diganti ke zhenzhub-tools-sky-ice-v1 agar klien memuat tema baru.

Deploy: unggah seluruh isi folder ke root situs Netlify, termasuk netlify/functions/am-prem.js.
