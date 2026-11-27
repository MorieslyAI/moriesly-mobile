# 📷 Panduan Camera Permissions & App Icons

Panduan lengkap untuk setup camera permissions dan logo aplikasi (icon & splash screen).

---

## 📷 PART 1: CAMERA PERMISSIONS

### Kenapa Perlu Setup Manual?

Capacitor Camera plugin sudah terinstall, tapi permissions perlu dikonfigurasi di **native project** (Android & iOS).

### 🤖 Android Camera Permissions

**Step 1: Add Android Platform (kalau belum)**

```bash
cd moriesly-mobile
npx cap add android
```

**Step 2: Edit AndroidManifest.xml**

File: `android/app/src/main/AndroidManifest.xml`

Tambahkan permissions di dalam tag `<manifest>` (SEBELUM tag `<application>`):

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- CAMERA PERMISSIONS - TAMBAHKAN INI -->
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"/>
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" 
                     android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    
    <!-- Declare camera feature (optional, tapi recommended) -->
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />

    <!-- INTERNET & NETWORK (untuk API calls) -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="true">
        <!-- ... rest of your app config ... -->
    </application>

</manifest>
```

**Step 3: Runtime Permissions (sudah otomatis!)**

Capacitor Camera plugin otomatis request permission saat pertama kali pakai camera. Kode di web app:

```javascript
import { Camera } from '@capacitor/camera';

async function takePicture() {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: 'base64',
      source: 'camera' // atau 'photos' untuk gallery
    });
    
    // Camera permission otomatis di-request!
    console.log('Image:', image.base64String);
  } catch (error) {
    console.error('Camera error:', error);
  }
}
```

### 🍎 iOS Camera Permissions

**Step 1: Add iOS Platform (macOS only)**

```bash
npx cap add ios
```

**Step 2: Edit Info.plist**

File: `ios/App/App/Info.plist`

Tambahkan deskripsi permissions (iOS wajib kasih alasan kenapa app perlu akses):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <!-- ... existing keys ... -->
    
    <!-- CAMERA PERMISSIONS - TAMBAHKAN INI -->
    <key>NSCameraUsageDescription</key>
    <string>Moriesly AI memerlukan akses kamera untuk scan makanan dan menghitung kadar gula</string>
    
    <key>NSPhotoLibraryUsageDescription</key>
    <string>Moriesly AI memerlukan akses galeri foto untuk menganalisis gambar makanan</string>
    
    <key>NSPhotoLibraryAddUsageDescription</key>
    <string>Moriesly AI ingin menyimpan foto hasil scan ke galeri Anda</string>
    
    <!-- ... rest of your config ... -->
</dict>
</plist>
```

**Ganti teks sesuai kebutuhan!** Teks ini akan muncul saat user diminta izin.

### ✅ Test Camera Permissions

**1. Build dan jalankan app:**

```bash
# Android
npm run sync:android
npm run open:android
# Run app dari Android Studio

# iOS
npm run sync:ios
npm run open:ios
# Run app dari Xcode
```

**2. Coba fitur camera di app**

Saat pertama kali pakai camera, popup permission akan muncul:
- **Android:** "Allow Moriesly AI to take pictures and record video?"
- **iOS:** "Moriesly AI memerlukan akses kamera untuk scan makanan..."

**3. Kalau permission ditolak:**

User bisa enable manual di Settings:
- **Android:** Settings > Apps > Moriesly AI > Permissions > Camera
- **iOS:** Settings > Moriesly AI > Camera

---

## 🎨 PART 2: APP ICON & SPLASH SCREEN

### Persiapan Assets

Kamu perlu 2 gambar:

#### 1. **Icon (App Launcher Icon)**
- **Ukuran:** 1024x1024 px
- **Format:** PNG dengan background (JANGAN transparan!)
- **Nama file:** `icon.png`
- **Lokasi:** `moriesly-mobile/resources/icon.png`

**Tips Design:**
- Simple dan recognizable
- Hindari teks kecil (susah dibaca di icon kecil)
- Safe area: hindari elemen penting di pinggir (bisa ke-crop)
- Test di berbagai ukuran

#### 2. **Splash Screen**
- **Ukuran:** 2732x2732 px (square)
- **Format:** PNG
- **Nama file:** `splash.png`
- **Lokasi:** `moriesly-mobile/resources/splash.png`

**Tips Design:**
- Center logo/content di tengah
- Safe area: 1200x1200 px di tengah
- Background solid color (matching dengan app theme)
- Keep it simple, splash screen cuma muncul sebentar

### Struktur Folder

```
moriesly-mobile/
└── resources/
    ├── icon.png           (1024x1024 px)
    ├── splash.png         (2732x2732 px)
    └── README.txt         (panduan ini)
```

### Quick Design Templates

**Pakai tool online GRATIS:**

1. **Canva** (https://canva.com)
   - Template: "App Icon" atau "Logo"
   - Export: PNG 1024x1024

2. **Figma** (https://figma.com)
   - Buat artboard 1024x1024
   - Design icon
   - Export as PNG

3. **DALL-E / Midjourney** (AI Generated)
   - Prompt: "minimalist app icon for health tracking app, flat design, modern"
   - Resize ke 1024x1024

4. **IconKitchen** (https://icon.kitchen)
   - Upload logo/gambar
   - Auto generate icon berbagai style

### Generate Assets

**Step 1: Install Capacitor Assets**

```bash
cd moriesly-mobile
npm install --save-dev @capacitor/assets
```

**Step 2: Siapkan icon.png dan splash.png**

Taruh di folder `resources/`:

```bash
moriesly-mobile/
└── resources/
    ├── icon.png       ← Gambar icon 1024x1024 px
    └── splash.png     ← Gambar splash 2732x2732 px
```

**Step 3: Generate!**

```bash
npx capacitor-assets generate
```

Output:
```
✅ Generated Android icons
✅ Generated Android splash screens
✅ Generated iOS icons
✅ Generated iOS splash screens
```

**Step 4: Sync ke native projects**

```bash
npm run sync:android
npm run sync:ios
```

### Manual Setup (Kalau Auto Generate Gagal)

#### Android Manual

**Icon:**
1. Buat berbagai ukuran icon:
   - mdpi: 48x48
   - hdpi: 72x72
   - xhdpi: 96x96
   - xxhdpi: 144x144
   - xxxhdpi: 192x192

2. Taruh di folder:
   ```
   android/app/src/main/res/
   ├── mipmap-mdpi/ic_launcher.png
   ├── mipmap-hdpi/ic_launcher.png
   ├── mipmap-xhdpi/ic_launcher.png
   ├── mipmap-xxhdpi/ic_launcher.png
   └── mipmap-xxxhdpi/ic_launcher.png
   ```

**Splash Screen:**
1. Edit `android/app/src/main/res/values/styles.xml`
2. Set background color sesuai splash screen kamu

#### iOS Manual

**Icon:**
1. Buat App Icon Set di Xcode
2. Drag & drop berbagai ukuran icon
3. Sizes required: 20pt, 29pt, 40pt, 60pt, 76pt, 83.5pt, 1024pt

**Splash Screen:**
1. Edit `ios/App/App/Assets.xcassets/Splash.imageset/`
2. Replace dengan splash screen kamu

### Adaptive Icons (Android)

Untuk modern Android (8.0+), bisa pakai adaptive icon:

```
resources/
├── icon-foreground.png    (1024x1024, foreground layer)
└── icon-background.png    (1024x1024, background layer)
```

Generate:
```bash
npx capacitor-assets generate --iconBackgroundColor '#FFFFFF'
```

### Testing Icons

**1. Build app:**
```bash
npm run sync:android
npm run sync:ios
```

**2. Check icon:**
- Install app di device/emulator
- Lihat di home screen / app drawer
- Icon harus muncul dengan benar

**3. Check splash screen:**
- Buka app
- Splash screen harus muncul sebelum app load

### Troubleshooting

#### Icon tidak berubah

**Android:**
```bash
# Clear cache
cd android
./gradlew clean
cd ..
npm run sync:android
```

Atau uninstall app dari device, lalu install ulang.

**iOS:**
```bash
# Clean build
cd ios/App
rm -rf build/
cd ../..
npm run sync:ios
```

#### Splash screen background salah

Edit `capacitor.config.ts`:
```typescript
plugins: {
  SplashScreen: {
    backgroundColor: '#09090b',  // ← Ganti warna ini
    // ...
  }
}
```

#### Assets tidak generate

Check folder `resources/`:
```bash
ls -la resources/
# Harus ada icon.png dan splash.png
```

Check ukuran file:
```bash
# macOS/Linux
file resources/icon.png
# Output: PNG image data, 1024 x 1024

# Windows
# Right-click > Properties > Details
```

---

## 📋 Checklist Setup

### Camera Permissions:

- [ ] Android: `AndroidManifest.xml` updated
- [ ] iOS: `Info.plist` updated  
- [ ] Test camera di emulator/device
- [ ] Permission popup muncul
- [ ] Camera berfungsi setelah allow permission

### App Icons:

- [ ] Design icon 1024x1024 px
- [ ] Design splash 2732x2732 px
- [ ] Taruh di `resources/` folder
- [ ] Install `@capacitor/assets`
- [ ] Run `npx capacitor-assets generate`
- [ ] Sync ke Android: `npm run sync:android`
- [ ] Sync ke iOS: `npm run sync:ios`
- [ ] Test icon muncul di home screen
- [ ] Test splash screen saat buka app

---

## 🎨 Contoh Code Camera

Implementasi lengkap di web app (moriesly-apps):

```javascript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

// Take photo dari camera
async function takePhoto() {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: true,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera
    });
    
    const base64Image = image.base64String;
    // Use base64Image untuk scan API
    return base64Image;
  } catch (error) {
    console.error('Error taking photo:', error);
    throw error;
  }
}

// Pick photo dari gallery
async function pickPhoto() {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Photos
    });
    
    return image.base64String;
  } catch (error) {
    console.error('Error picking photo:', error);
    throw error;
  }
}

// Choose: camera atau gallery
async function getPhoto() {
  const actionSheet = confirm('Gunakan kamera atau pilih dari galeri?');
  
  if (actionSheet) {
    return await takePhoto();
  } else {
    return await pickPhoto();
  }
}
```

### Integration dengan Existing Code

Kalau di `moriesly-apps` sudah pakai input file HTML:

```javascript
// BEFORE (web only):
<input type="file" accept="image/*" capture="camera" />

// AFTER (support mobile):
import { Capacitor } from '@capacitor/core';

async function handleImageUpload() {
  // Check kalau running di native mobile
  if (Capacitor.isNativePlatform()) {
    // Pakai Capacitor Camera
    const image = await Camera.getPhoto({...});
    return image.base64String;
  } else {
    // Pakai HTML file input (web browser)
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.click();
    // ... handle file selection
  }
}
```

---

## 🎉 Selesai!

Sekarang app kamu punya:
- ✅ Camera permissions yang proper
- ✅ Icon yang keren
- ✅ Splash screen yang profesional

**Next steps:**
1. Design icon & splash (atau hire designer)
2. Generate assets
3. Test di device
4. Deploy!

---

## 📚 Resources

### Design Tools:
- [Canva](https://canva.com) - Template gratis
- [Figma](https://figma.com) - Professional design
- [IconKitchen](https://icon.kitchen) - Icon generator

### Icon Design Guidelines:
- [Android Icon Design](https://developer.android.com/guide/practices/ui_guidelines/icon_design_launcher)
- [iOS App Icon](https://developer.apple.com/design/human-interface-guidelines/app-icons)

### Capacitor Docs:
- [Camera Plugin](https://capacitorjs.com/docs/apis/camera)
- [Assets Generation](https://github.com/ionic-team/capacitor-assets)
- [Splash Screen](https://capacitorjs.com/docs/apis/splash-screen)

---

**Happy Designing! 🎨📱**