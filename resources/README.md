# 📁 Resources Folder - App Icons & Splash Screens

Folder ini berisi assets untuk icon dan splash screen aplikasi mobile.

## 📋 Yang Dibutuhkan

### 1. Icon (App Launcher Icon)
- **File:** `icon.png`
- **Ukuran:** 1024 x 1024 px
- **Format:** PNG
- **Background:** WAJIB ada (jangan transparan!)
- **Tips:**
  - Design simple dan recognizable
  - Hindari teks kecil
  - Safe area: jangan taruh elemen penting di pinggir (bisa ke-crop)
  - Test di berbagai ukuran

### 2. Splash Screen
- **File:** `splash.png`
- **Ukuran:** 2732 x 2732 px
- **Format:** PNG
- **Tips:**
  - Center logo/content di tengah
  - Safe area: 1200 x 1200 px di tengah
  - Background solid color matching app theme
  - Keep it simple (splash cuma muncul sebentar)

## 🎨 Cara Membuat Icon/Splash

### Opsi 1: Design Sendiri
1. Pakai **Canva** (https://canva.com)
   - Pilih template "App Icon" atau "Logo"
   - Design sesuai brand kamu
   - Export PNG 1024x1024

2. Pakai **Figma** (https://figma.com)
   - Buat artboard 1024x1024
   - Design icon
   - Export as PNG

3. Pakai **Photoshop/GIMP**
   - Canvas 1024x1024
   - Design icon
   - Save as PNG

### Opsi 2: AI Generated
1. **DALL-E / Midjourney**
   - Prompt: "minimalist app icon for AI health tracking app, flat design, modern, professional"
   - Resize ke 1024x1024

2. **IconKitchen** (https://icon.kitchen)
   - Upload logo/gambar
   - Auto generate berbagai style
   - Download yang cocok

### Opsi 3: Hire Designer
- Fiverr
- Upwork
- 99designs

## 🚀 Generate Assets

Setelah punya `icon.png` dan `splash.png` di folder ini:

```bash
# 1. Install tool
npm install --save-dev @capacitor/assets

# 2. Generate semua ukuran icon & splash
npx capacitor-assets generate

# 3. Sync ke native projects
npm run sync:android
npm run sync:ios
```

Tool ini akan otomatis generate:
- ✅ Android icons (semua densities: mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)
- ✅ Android splash screens
- ✅ iOS icons (semua sizes)
- ✅ iOS splash screens

## 📁 Struktur File

```
resources/
├── icon.png          (1024x1024 px) ← WAJIB
├── splash.png        (2732x2732 px) ← WAJIB
└── README.md         (file ini)
```

### Optional: Adaptive Icons (Android)
Untuk modern Android dengan shape yang bisa berubah:

```
resources/
├── icon-foreground.png    (1024x1024, layer depan)
├── icon-background.png    (1024x1024, layer belakang)
└── ...
```

Generate:
```bash
npx capacitor-assets generate --iconBackgroundColor '#FFFFFF'
```

## ✅ Checklist

- [ ] Buat/download icon.png (1024x1024 px)
- [ ] Buat/download splash.png (2732x2732 px)
- [ ] Taruh kedua file di folder ini
- [ ] Install `@capacitor/assets`
- [ ] Run `npx capacitor-assets generate`
- [ ] Sync ke Android & iOS
- [ ] Test di device/emulator
- [ ] Verify icon muncul di home screen
- [ ] Verify splash screen muncul saat buka app

## 🎨 Design Guidelines

### Icon Design:
- **Simple is better** - Icon kecil di home screen
- **High contrast** - Mudah dibedakan dari icon lain
- **No text** - Atau minimal text
- **Flat design** - Modern dan timeless
- **Brand colors** - Konsisten dengan brand

### Splash Screen:
- **Match app theme** - Background color sama dengan app
- **Logo centered** - Di tengah safe area
- **Fast loading** - Simple design load lebih cepat
- **Consistent branding** - Logo/colors sama dengan icon

## 🐛 Troubleshooting

### Icon tidak berubah setelah generate
```bash
# Android: uninstall app dari device, install ulang
# Atau clear build:
cd android && ./gradlew clean && cd ..

# iOS: clean build
cd ios/App && rm -rf build/ && cd ../..
```

### Error saat generate
```bash
# Check file ada dan ukuran benar:
ls -la resources/
file resources/icon.png

# Reinstall tool:
npm uninstall @capacitor/assets
npm install --save-dev @capacitor/assets
```

## 📚 Resources

- [Android Icon Guidelines](https://developer.android.com/guide/practices/ui_guidelines/icon_design_launcher)
- [iOS App Icon Guidelines](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [Capacitor Assets Docs](https://github.com/ionic-team/capacitor-assets)
- [Icon Design Best Practices](https://www.smashingmagazine.com/2020/08/icon-design-best-practices/)

## 💡 Tips Pro

1. **Export @2x dan @3x** dari design tool untuk quality terbaik
2. **Test di real device** - Emulator kadang render berbeda
3. **Check berbagai themes** - Light & dark mode
4. **A/B test** - Minta feedback dari user tentang icon
5. **Keep it updated** - Redesign icon every few years

---

**Need help?** Baca `CAMERA-AND-ICONS.md` untuk panduan lengkap!