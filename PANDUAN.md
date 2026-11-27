# 📱 Panduan Setup Moriesly Mobile

Panduan lengkap setup aplikasi mobile Moriesly AI menggunakan Capacitor - **TANPA MENGUBAH KODE DI moriesly-apps!**

## 🎯 Apa yang Akan Dibuat?

Kita akan membuat aplikasi Android & iOS dari web app yang sudah ada, dengan cara:
- ✅ **Kode web tetap utuh** di folder `moriesly-apps`
- ✅ Folder `moriesly-mobile` hanya sebagai "pembungkus" (wrapper)
- ✅ Bisa update web app kapan saja tanpa ganggu mobile
- ✅ Aplikasi native asli untuk Android & iOS

## 📋 Persiapan

### Yang Harus Diinstall:

#### Untuk Semua Platform:
- ✅ Node.js (v16 atau lebih baru)
- ✅ npm atau yarn

#### Untuk Android:
- ✅ [Android Studio](https://developer.android.com/studio) (terbaru)
- ✅ Android SDK (terinstall via Android Studio)
- ✅ Java JDK 11 atau 17

#### Untuk iOS (macOS only):
- ✅ macOS
- ✅ [Xcode](https://apps.apple.com/us/app/xcode/id497799835) (versi terbaru dari App Store)
- ✅ CocoaPods: `sudo gem install cocoapods`

## 🚀 Langkah-Langkah Setup

### Step 1: Install Dependencies

Buka terminal/command prompt, lalu:

```bash
cd moriesly-mobile
npm install
```

Tunggu sampai selesai download semua package.

### Step 2: Build Web App

```bash
npm run build:web
```

Ini akan:
- Masuk ke folder `moriesly-apps`
- Jalankan `npm run build`
- Buat folder `dist` dengan hasil build

### Step 3: Copy Build ke Mobile

```bash
npm run copy:web
```

Ini akan copy semua file dari `moriesly-apps/dist` ke `moriesly-mobile/www`

**ATAU** bisa langsung jalankan gabungan:

```bash
npm run build:all
```

### Step 4A: Setup Android

```bash
npx cap add android
```

Ini akan:
- Buat folder `android/` dengan project Android Studio
- Setup konfigurasi dasar
- Install dependencies Android

Lalu sync:

```bash
npm run sync:android
```

### Step 4B: Setup iOS (macOS saja)

```bash
npx cap add ios
```

Ini akan:
- Buat folder `ios/` dengan project Xcode
- Setup konfigurasi dasar
- Install pods

Lalu sync:

```bash
npm run sync:ios
```

## 📱 Menjalankan Aplikasi

### Android

**Cara 1: Otomatis**
```bash
npm run android
```

Ini akan:
1. Build web app
2. Copy ke www
3. Sync ke Android
4. Buka Android Studio

**Cara 2: Manual**
```bash
# 1. Build & sync
npm run sync:android

# 2. Buka Android Studio
npm run open:android

# 3. Di Android Studio:
#    - Tunggu Gradle sync selesai
#    - Pilih device/emulator
#    - Klik tombol Run (▶️)
```

### iOS (macOS only)

**Cara 1: Otomatis**
```bash
npm run ios
```

**Cara 2: Manual**
```bash
# 1. Build & sync
npm run sync:ios

# 2. Buka Xcode
npm run open:ios

# 3. Di Xcode:
#    - Pilih simulator atau device
#    - Klik tombol Run (▶️)
```

## 🔄 Workflow Development

### Saat Ubah Kode Web

**Scenario:** Kamu edit sesuatu di `moriesly-apps/App.tsx`

```bash
# 1. Edit file di moriesly-apps seperti biasa
#    (pakai editor favorit kamu)

# 2. Test di browser (opsional)
cd moriesly-apps
npm run dev
# Buka http://localhost:3000

# 3. Kalau sudah OK, sync ke mobile
cd ../moriesly-mobile
npm run sync:android   # untuk Android
# ATAU
npm run sync:ios       # untuk iOS

# 4. Run ulang app di Android Studio/Xcode
```

### Live Reload untuk Development (Opsional)

Biar gak perlu build ulang terus-terusan:

**1. Jalankan dev server web:**
```bash
cd moriesly-apps
npm run dev
```

**2. Cek IP komputer kamu:**

Windows:
```bash
ipconfig
# Cari IPv4 Address, contoh: 192.168.1.100
```

macOS/Linux:
```bash
ifconfig
# Atau
ip addr
# Cari inet, contoh: 192.168.1.100
```

**3. Edit `capacitor.config.ts`:**
```typescript
const config: CapacitorConfig = {
  appId: 'com.moriesly.ai',
  appName: 'Moriesly AI',
  webDir: 'www',
  server: {
    url: 'http://192.168.1.100:3000',  // ← Ganti dengan IP kamu!
    cleartext: true
  },
  // ... sisanya tetap
};
```

**4. Sync & run:**
```bash
npm run sync:android
```

Sekarang setiap perubahan di web langsung keliatan di mobile!

⚠️ **INGAT:** Hapus bagian `server: { url: ... }` sebelum build production!

## 📦 Build Production (APK/AAB/IPA)

### Android APK

**1. Build web production:**
```bash
npm run build:all
```

**2. Buka Android Studio:**
```bash
npm run open:android
```

**3. Di Android Studio:**
- Menu: `Build` → `Generate Signed Bundle / APK`
- Pilih `APK`
- Klik `Next`

**4. Setup Keystore (kalau belum punya):**
- Klik `Create new...`
- Isi informasi:
  - Key store path: `C:\Users\YourName\moriesly-keystore.jks` (contoh)
  - Password: (buat password kuat)
  - Alias: `moriesly`
  - Password: (sama atau beda)
  - Validity: 25 tahun
  - First and Last Name: Nama kamu
- Klik `OK`

**5. Build:**
- Pilih keystore yang baru dibuat
- Isi password
- Pilih `release`
- Klik `Finish`

**6. APK akan ada di:**
```
android/app/release/app-release.apk
```

### Android AAB (untuk Google Play Store)

Sama seperti di atas, tapi di step 3 pilih `Android App Bundle` bukan `APK`.

AAB akan ada di:
```
android/app/release/app-release.aab
```

### iOS IPA (macOS only)

**1. Build web production:**
```bash
npm run build:all
```

**2. Buka Xcode:**
```bash
npm run open:ios
```

**3. Di Xcode:**
- Pilih `Any iOS Device (arm64)` atau device fisik
- Menu: `Product` → `Archive`
- Tunggu proses build selesai

**4. Di Organizer window:**
- Pilih archive yang baru dibuat
- Klik `Distribute App`
- Pilih metode:
  - **App Store Connect**: untuk upload ke App Store
  - **Ad Hoc**: untuk testing internal
  - **Development**: untuk development
  - **Enterprise**: kalau punya akun enterprise

**5. Follow wizard sampai selesai**

IPA akan tersimpan di lokasi yang kamu pilih.

## 🎨 Customization

### Ganti Nama & Icon App

**1. Nama App:**

Edit `capacitor.config.ts`:
```typescript
appName: 'Moriesly AI',  // ← Ganti ini
```

**2. App ID (Bundle ID):**
```typescript
appId: 'com.moriesly.ai',  // ← Ganti sesuai domain kamu
```

**3. Icon & Splash Screen:**

Siapkan gambar:
- Icon: 1024x1024 px (PNG)
- Splash: 2732x2732 px (PNG)

Taruh di:
```
moriesly-mobile/resources/
├── icon.png
└── splash.png
```

Install tool:
```bash
npm install @capacitor/assets --save-dev
```

Generate:
```bash
npx capacitor-assets generate
```

### Ganti Warna Tema

Edit `capacitor.config.ts`:
```typescript
plugins: {
  SplashScreen: {
    backgroundColor: '#09090b',  // ← Warna splash
  },
  StatusBar: {
    backgroundColor: '#09090b',  // ← Warna status bar
  }
}
```

## 🐛 Troubleshooting

### Error: "Web build not found"

**Solusi:**
```bash
cd moriesly-apps
npm install
npm run build
cd ../moriesly-mobile
npm run copy:web
```

### Android: Gradle sync failed

**Solusi:**
```bash
# Di folder moriesly-mobile
rm -rf android/
npx cap add android
npm run sync:android
```

Atau di Android Studio:
- File → Invalidate Caches → Invalidate and Restart

### iOS: Pod install failed

**Solusi:**
```bash
cd ios/App
pod repo update
pod install
cd ../..
```

### Aplikasi crash saat dibuka

**Kemungkinan:**
1. **Lupa build web:** Jalankan `npm run build:all`
2. **Folder www kosong:** Check apakah ada file di `moriesly-mobile/www/`
3. **Error di console:** Buka Chrome DevTools di Android/Safari di iOS untuk lihat error

**Check di Chrome DevTools (Android):**
1. Hubungkan device via USB
2. Enable USB Debugging di Android
3. Buka `chrome://inspect` di Chrome
4. Pilih aplikasi kamu
5. Lihat Console untuk error

**Check di Safari (iOS):**
1. Enable Web Inspector di iOS: Settings → Safari → Advanced → Web Inspector
2. Buka Safari di Mac
3. Menu: Develop → [Device Name] → [App Name]
4. Lihat Console

### Perubahan tidak muncul

**Solusi:**
```bash
# Clear cache dan rebuild
npm run build:all
npx cap sync --force

# Atau hapus app dari device dan install ulang
```

### Port 3000 sudah dipakai

**Solusi:**

Edit `moriesly-apps/vite.config.ts`:
```typescript
server: {
  port: 3001,  // ← Ganti ke port lain
  host: '0.0.0.0',
},
```

## 📚 Resources Berguna

### Dokumentasi:
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Android Developer](https://developer.android.com/)
- [iOS Developer](https://developer.apple.com/)

### Plugins Tambahan:
- [Capacitor Plugins](https://capacitorjs.com/docs/plugins)
- [Capacitor Community](https://github.com/capacitor-community)

### Tutorial:
- [Capacitor Android Setup](https://capacitorjs.com/docs/android)
- [Capacitor iOS Setup](https://capacitorjs.com/docs/ios)
- [Publishing to Play Store](https://capacitorjs.com/docs/android/deploying-to-google-play)
- [Publishing to App Store](https://capacitorjs.com/docs/ios/deploying-to-app-store)

## ✅ Checklist Deployment

### Sebelum Upload ke Store:

- [ ] Ganti app ID jadi milik kamu (`com.yourcompany.app`)
- [ ] Ganti nama app
- [ ] Buat icon & splash screen sendiri
- [ ] Test di device fisik
- [ ] Build production (bukan debug)
- [ ] Test APK/IPA sebelum upload
- [ ] Update version di `package.json`
- [ ] Buat signing key untuk Android
- [ ] Daftar Apple Developer Program untuk iOS ($99/tahun)
- [ ] Daftar Google Play Console untuk Android ($25 sekali)

### Android:
- [ ] Buat signed APK/AAB
- [ ] Test di beberapa device berbeda
- [ ] Screenshot untuk Play Store (min 2)
- [ ] Privacy Policy URL
- [ ] Isi store listing

### iOS:
- [ ] Archive dengan distribution certificate
- [ ] Test di TestFlight
- [ ] Screenshot untuk App Store (berbagai ukuran)
- [ ] Privacy Policy URL
- [ ] Isi App Store listing

## 🎉 Selamat!

Aplikasi web kamu sekarang jadi aplikasi mobile native!

**Keuntungan setup ini:**
- ✅ Kode web di `moriesly-apps` tetap bersih
- ✅ Bisa develop web & mobile terpisah
- ✅ Web app tetap bisa diakses via browser
- ✅ Mobile app punya performa native
- ✅ Bisa publish ke Play Store & App Store

**Next steps:**
1. Test aplikasi dengan user
2. Perbaiki bug yang ditemukan
3. Tambah fitur baru
4. Update versi
5. Deploy!

---

**Need help?** Check troubleshooting section atau buka issue di GitHub!