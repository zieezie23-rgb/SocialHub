# SocialHub Monitor — PWA starter

PWA dashboard untuk memantau dua akun Instagram Professional (kasihinfo.mase dan _by_zie_), Threads, YouTube, dan TikTok.

## Yang sudah tersedia
- Dashboard responsif untuk Android dan desktop.
- Manifest PWA dan service worker untuk instalasi/offline shell.
- Kartu empat platform, status koneksi, ringkasan metrik, dan area analitik konten.
- Tidak menyimpan password akun sosial media.
- Struktur awal siap disambungkan ke backend OAuth/API.

## Status penting
Versi ini adalah **fondasi UI PWA**, bukan integrasi API produksi. Statistik sengaja tidak diisi angka palsu. Tombol koneksi belum melakukan OAuth sampai kredensial aplikasi dan backend disiapkan.

## Cara menjalankan
Jalankan dari folder ini menggunakan server HTTPS/localhost, misalnya:
`python -m http.server 8080`
Lalu buka `http://localhost:8080`. Untuk instalasi PWA di perangkat nyata, deploy ke hosting HTTPS.

## Integrasi API yang perlu disiapkan
1. YouTube: Google Cloud project, YouTube Data API v3, OAuth consent screen, OAuth client.
2. Instagram: Meta developer app, Instagram Graph API, akun Professional yang memenuhi persyaratan, izin insight yang sesuai.
3. Threads: Meta developer app dan Threads API scopes.
4. TikTok: TikTok for Developers app, Login Kit/Display API atau produk analytics yang disetujui dan scopes yang tersedia.

OAuth callback dan token harus ditangani backend. Jangan meletakkan client secret atau access token jangka panjang di `app.js`/browser local storage.

## Tahap berikutnya
- Tentukan nama/handle akun yang akan dihubungkan pada tiap platform.
- Siapkan OAuth app dan callback URL pada hosting.
- Implementasikan backend token exchange, refresh, encrypted token storage, rate-limit, dan endpoint sinkronisasi.
- Isi dashboard hanya dengan metrik yang benar-benar dikembalikan API; beberapa metrik berbeda antar-platform dan tergantung izin.
