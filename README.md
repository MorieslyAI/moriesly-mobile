# 📱 Moriesly Mobile

Mobile wrapper untuk aplikasi Moriesly AI menggunakan Capacitor. Folder ini **TIDAK mengubah kode di moriesly-apps**, hanya membungkusnya menjadi aplikasi mobile native.

## 📂 Struktur Project

```
moriesly-ai (1)/
├── moriesly-apps/          # ← Kode web asli (TIDAK DIUBAH!)
│   ├── src/
│   ├── dist/               # Build output web
│   └── package.json
│
└── moriesly-mobile/        # ← Mobile wrapper (folder ini)
    ├── android/            # Android project (akan dibuat)
    ├── ios/                # iOS project (akan dibuat)
    ├── www/                # Copy dari moriesly-apps/dist
    ├── scripts/
    │   └── copy-web-build.js
    ├── capacitor.config.ts
    └── package.json
```

## 🚀 Quick Start

### 1️⃣ Install Dependencies

```bash
cd moriesly-mobile
npm install
```

### 2️⃣ Build Web App & Setup Mobile

```bash
# Build web app dan copy ke mobile wrapper
npm run build:all

# Initialize Android platform
npx cap add android

# Initialize iOS platform (macOS only)
npx cap add ios
```

### 3️⃣ Run di Android

```bash
# Sync dan buka Android Studio
npm run android

# Atau manual:
npm run sync:android
npm run open:android
```

### 4️⃣ Run di iOS (macOS + Xcode required)

```bash
# Sync dan buka Xcode
npm run ios

# Atau manual:
npm run sync:ios
npm run open:ios
```

## 📝 Available Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run build:web` | Build aplikasi web di folder moriesly-apps |
| `npm run copy:web` | Copy hasil build ke folder www |
| `npm run build:all` | Build web + copy (gabungan 2 command di atas) |
| `npm run sync` | Build all + sync ke Android & iOS |
| `npm run sync:android` | Build all + sync ke Android saja |
| `npm run sync:ios` | Build all + sync ke iOS saja |
| `npm run open:android` | Buka Android Studio |
| `npm run open:ios` | Buka Xcode |
| `npm run android` | Full flow: build + sync + open Android |
| `npm run ios` | Full flow: build + sync + open iOS |

## 🔧 Konfigurasi

### App ID & Name

Edit file `capacitor.config.ts`:

```typescript
const config: CapacitorConfig = {
  appId: 'com.moriesly.ai',        // ← Ubah sesuai kebutuhan
  appName: 'Moriesly AI',          // ← Nama app di home screen
  // ...
};
```

### Permissions

Aplikasi ini sudah include permission untuk:
- 📷 Camera (untuk scan makanan)
- 🖼️ Photo Library
- 🔔 Push Notifications
- 📳 Haptics/Vibration

## 🛠️ Development Workflow

Wrapper ini bisa membungkus **2 sumber web app**:
- `moriesly-apps/` (default scripts lama)
- `MorieslyRevamp/` (scripts baru dengan suffix `:revamp`)

### A) Workflow untuk `MorieslyRevamp/` (yang kamu sebut)

Setiap kali ubah kode web:

```bash
# 1. Edit kode di MorieslyRevamp/
cd ../MorieslyRevamp
# ... edit files ...

# 2. Build & sync ke mobile
cd ../moriesly-mobile
npm run sync:android:revamp   # untuk Android
# atau
npm run sync:ios:revamp       # untuk iOS
```

### B) Workflow untuk `moriesly-apps/` (default)

```bash
cd ../moriesly-apps
# ... edit files ...

cd ../moriesly-mobile
npm run sync:android
# atau
npm run sync:ios
```

### Live Reload (Opsional)

Untuk development lebih cepat, bisa pakai live reload:

1. Jalankan web dev server:
```bash
cd moriesly-apps
npm run dev
```

2. Edit `capacitor.config.ts`, tambahkan:
```typescript
server: {
  url: 'http://192.168.1.X:3000',  // IP komputer kamu
  cleartext: true
}
```

3. Sync dan run di device
```bash
npm run sync:android
```

⚠️ **PENTING:** Hapus konfigurasi `server.url` sebelum build production!

## 📦 Build untuk Production

### Android APK/AAB

```bash
# 1. Build web production
npm run build:all

# 2. Buka Android Studio
npm run open:android

# 3. Di Android Studio:
# - Build > Generate Signed Bundle/APK
# - Pilih APK atau AAB
# - Setup keystore (kalau belum punya)
# - Build!
```

### iOS IPA (macOS only)

```bash
# 1. Build web production
npm run build:all

# 2. Buka Xcode
npm run open:ios

# 3. Di Xcode:
# - Product > Archive
# - Distribute App
# - Pilih method (App Store, Ad Hoc, dll)
```

## 🔌 Native Plugins

Plugins yang sudah terinstall:

- `@capacitor/camera` - Akses kamera & photo library
- `@capacitor/filesystem` - Baca/tulis file
- `@capacitor/push-notifications` - Push notifications
- `@capacitor/haptics` - Vibration/haptic feedback
- `@capacitor/status-bar` - Customize status bar
- `@capacitor/splash-screen` - Splash screen

## 🐛 Troubleshooting

### Error: Web build not found

```bash
cd moriesly-apps
npm run build
cd ../moriesly-mobile
npm run copy:web
```

### Android build error

```bash
# Clear Android build
rm -rf android/
npx cap add android
npm run sync:android
```

### iOS build error

```bash
# Clear iOS build
rm -rf ios/
npx cap add ios
npm run sync:ios
```

### Perubahan tidak muncul di app

```bash
# Force sync ulang
npm run build:all
npx cap sync --force
```

## 📚 Resources

- [Capacitor Docs](https://capacitorjs.com/docs)
- [Android Development](https://capacitorjs.com/docs/android)
- [iOS Development](https://capacitorjs.com/docs/ios)
- [Capacitor Plugins](https://capacitorjs.com/docs/plugins)

## ⚠️ Important Notes

1. **Jangan edit kode di folder `www/`** - folder ini auto-generated dari moriesly-apps/dist
2. **Jangan commit folder `www/`, `android/build`, `ios/build`** - tambahkan ke .gitignore
3. **Selalu run `npm run build:all`** sebelum test di mobile
4. **moriesly-apps tetap berfungsi normal** sebagai web app

## 🎉 Happy Coding!

Aplikasi web Anda sekarang bisa jadi aplikasi mobile tanpa ubah kode aslinya!