# Panduan Build APK di GitHub Actions

Repository ini sudah dikonfigurasi dengan **Capacitor 9** dan **GitHub Actions** sehingga bisa langsung menghasilkan file `.apk` siap pasang di Android tanpa perlu menginstal Android Studio.

## Langkah Cepat (Langsung Jadi APK)

1. Push/hubungkan proyek ini ke repository GitHub Anda (branch `main` atau `master`).
2. Buka repository di GitHub, lalu masuk ke tab **Actions**.
3. Workflow **Build Android APK - SMPN 21 Arjawinangun** akan berjalan otomatis setiap kali Anda melakukan push. Anda juga bisa menjalankannya manual dengan menekan tombol **Run workflow**.
4. Tunggu hingga proses selesai (centang hijau, sekitar 3–6 menit).
5. Klik hasil run tersebut, lalu unduh file artifact **SMPN21-Arjawinangun-APK**.
6. Ekstrak file ZIP-nya, salin `SMPN21-Arjawinangun.apk` ke HP Android, lalu pasang (*install*).

> Secara default workflow membangun **Debug APK** yang langsung ditandatangani otomatis sehingga siap dipasang tanpa konfigurasi secret apa pun.

## Opsional: Build Signed Release APK

Jika Anda ingin membangun **Release APK** bertanda tangan khusus (misalnya untuk distribusi resmi / Google Play), tambahkan 4 secret berikut di **Settings → Secrets and variables → Actions → New repository secret**:

- `ANDROID_KEYSTORE` — file `.jks` atau `.keystore` yang di-encode ke Base64
- `ANDROID_KEYSTORE_PASSWORD` — password keystore
- `ANDROID_KEY_ALIAS` — nama alias key
- `ANDROID_KEY_PASSWORD` — password alias key

Setelah keempat secret diisi, jalankan workflow secara manual via **Run workflow** dan pilih `release`.

## Build Lokal (Opsional)

Membutuhkan Node.js `>= 24`, JDK `21`, dan Android SDK 37:

```bash
npm install
npm run android:prepare
npm run cap:open
```

## Informasi Aplikasi

- **Nama Aplikasi**: SMPN 21 Arjawinangun
- **Package ID**: `id.sch.smpn21arjawinangun.portal`
- **Min Android**: Android 8.0 (API 26)
- **Target SDK**: Android API 37
