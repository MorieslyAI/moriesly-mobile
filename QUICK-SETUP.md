# 🚀 Quick Setup Guide - Moriesly Mobile

Panduan cepat untuk setup camera permissions dan app icons.

---

## 📋 Ringkasan

File ini adalah **ringkasan singkat** dari 3 dokumen lengkap:
1. `CAMERA-AND-ICONS.md` - Panduan lengkap camera & icons
2. `CAMERA-IMPLEMENTATION.md` - Code examples untuk camera
3. `resources/README.md` - Spesifikasi assets

---

## ⚡ Quick Start (5 Menit)

### 1️⃣ Setup Platform (Pertama Kali)

```bash
cd moriesly-mobile

# Install dependencies
npm install

# Build web app
npm run build:all

# Add Android platform
npx cap add android

# Add iOS platform (macOS only)
npx cap add ios
```

### 2️⃣ Camera Permissions

**Android:** Edit `android/app/src/main/AndroidManifest.xml`

Tambahkan SEBELUM tag `<application>`:

```xml
<!-- CAMERA PERMISSIONS -->
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"/>
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" 
                 android:maxSdkVersion="32" />
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />

<!-- Camera features -->
<uses-feature android:name="android.hardware.camera" android:required="false" />
```

**iOS:** Edit `ios/App/App/Info.plist`

Tambahkan:

```xml
<key>NSCameraUsageDescription</key>
<string>Moriesly AI memerlukan akses kamera untuk scan makanan dan menghitung kadar gula</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>Moriesly AI memerlukan akses galeri foto untuk menganalisis gambar makanan</string>
```

### 3️⃣ App Icons & Splash Screen

**A. Siapkan Gambar:**

- `icon.png` - 1024x1024 px
- `splash.png` - 2732x2732 px

Taruh di folder `resources/`

**B. Generate Assets:**

```bash
# Install tool
npm install --save-dev @capacitor/assets

# Generate
npm run assets:generate

# Sync
npm run sync:android
npm run sync:ios
```

### 4️⃣ Run App

```bash
# Android
npm run android

# iOS (macOS only)
npm run ios
```

---

## 📱 Camera Implementation di Web App

### Install di moriesly-apps:

```bash
cd moriesly-apps
npm install @capacitor/camera @capacitor/core
```

### Basic Usage:

```typescript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';

// Take photo
async function takePicture() {
  if (Capacitor.isNativePlatform()) {
    // Mobile
    const image = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera
    });
    return image.base64String;
  } else {
    // Web - pakai file input
    // ... existing code ...
  }
}
```

---

## 🎨 Design Assets - Tools Rekomendasi

### Icon Design:
- **Canva** (https://canva.com) - Template gratis
- **Figma** (https://figma.com) - Professional
- **IconKitchen** (https://icon.kitchen) - Auto generate

### AI Generated:
- **DALL-E / Midjourney**
  - Prompt: "minimalist health app icon, flat design, modern"

---

## ✅ Checklist

### Camera Permissions:
- [ ] AndroidManifest.xml updated
- [ ] Info.plist updated (iOS)
- [ ] Test camera di device
- [ ] Permission popup muncul
- [ ] Camera berfungsi

### App Icons:
- [ ] icon.png (1024x1024) di resources/
- [ ] splash.png (2732x2732) di resources/
- [ ] Run `npm run assets:generate`
- [ ] Sync to native: `npm run sync:android`
- [ ] Icon muncul di home screen
- [ ] Splash screen muncul saat buka app

### CORS Backend:
- [ ] server.js updated (sudah done!)
- [ ] Backend deployed ke VM
- [ ] Test API dari mobile app
- [ ] No CORS errors

---

## 🐛 Troubleshooting

### Camera tidak berfungsi
```
✅ Check: AndroidManifest.xml ada permissions
✅ Check: Permission granted di Settings
✅ Check: Running di device (bukan emulator)
```

### Icon tidak muncul
```bash
# Uninstall app dari device, install ulang
# Atau clean build:
cd android && ./gradlew clean && cd ..
npm run sync:android
```

### CORS Error
```
✅ Backend sudah update? (server.js)
✅ Backend sudah restart?
✅ Check origin di console log
```

---

## 📚 Dokumentasi Lengkap

- **CAMERA-AND-ICONS.md** - Tutorial lengkap camera & icons
- **CAMERA-IMPLEMENTATION.md** - Code examples & integration
- **CORS-FIX.md** - Panduan CORS troubleshooting
- **PANDUAN.md** - Setup & deployment lengkap
- **resources/README.md** - Asset specifications

---

## 🎯 Next Steps

1. ✅ Setup camera permissions
2. ✅ Design & generate icons
3. ✅ Test di device
4. ✅ Deploy backend CORS fix
5. 🚀 Publish to Play Store / App Store

---

## 💡 Tips

- **Test di real device**, bukan emulator
- **Design simple icons** - lebih recognizable
- **Safe area matters** - jangan taruh elemen penting di pinggir
- **Backup code** sebelum edit AndroidManifest.xml

---

## 📞 Need Help?

Baca dokumentasi lengkap di:
- `CAMERA-AND-ICONS.md` - Untuk camera & icons
- `PANDUAN.md` - Untuk setup general
- `CORS-FIX.md` - Untuk masalah API

---

**Happy Building! 🚀📱**