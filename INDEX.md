# 📚 Moriesly Mobile - Documentation Index

Selamat datang di Moriesly Mobile! Ini adalah dokumentasi lengkap untuk setup aplikasi mobile.

---

## 🚀 Mulai Dari Sini

**Baru pertama kali?** Baca dokumen dalam urutan ini:

1. ✅ **[QUICK-SETUP.md](QUICK-SETUP.md)** - Setup cepat 5 menit (MULAI DI SINI!)
2. ✅ **[PANDUAN.md](PANDUAN.md)** - Panduan lengkap setup & deployment
3. ✅ **[CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md)** - Camera permissions & app icons
4. ✅ **[CORS-FIX.md](CORS-FIX.md)** - Mengatasi masalah CORS dengan backend

---

## 📖 Dokumentasi Lengkap

### 🎯 Setup & Deployment

| File | Deskripsi | Untuk Siapa |
|------|-----------|-------------|
| **[QUICK-SETUP.md](QUICK-SETUP.md)** | Setup cepat 5 menit | ⭐ MULAI DI SINI! |
| **[PANDUAN.md](PANDUAN.md)** | Tutorial lengkap Bahasa Indonesia | Pemula & Advanced |
| **[README.md](README.md)** | Overview project & command reference | Developer |

### 📷 Camera & Assets

| File | Deskripsi | Untuk Siapa |
|------|-----------|-------------|
| **[CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md)** | Setup camera permissions & app icons | Designer & Developer |
| **[CAMERA-IMPLEMENTATION.md](CAMERA-IMPLEMENTATION.md)** | Code examples & integration | Developer |
| **[resources/README.md](resources/README.md)** | Spesifikasi icon & splash screen | Designer |

### 🔧 Backend & API

| File | Deskripsi | Untuk Siapa |
|------|-----------|-------------|
| **[CORS-FIX.md](CORS-FIX.md)** | Troubleshooting CORS errors | Developer & DevOps |
| **[../moriesly-be/DEPLOY-CORS-FIX.md](../moriesly-be/DEPLOY-CORS-FIX.md)** | Backend deployment guide | DevOps |

---

## 🎓 Tutorial by Use Case

### "Saya baru setup project ini"
1. Baca **[QUICK-SETUP.md](QUICK-SETUP.md)**
2. Install dependencies: `npm install`
3. Build web: `npm run build:all`
4. Add platform: `npx cap add android`
5. Run: `npm run android`

### "Saya mau setup camera"
1. Baca **[CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md)** - Part 1
2. Edit `AndroidManifest.xml` (Android)
3. Edit `Info.plist` (iOS)
4. Test di device
5. Untuk implementasi code: **[CAMERA-IMPLEMENTATION.md](CAMERA-IMPLEMENTATION.md)**

### "Saya mau ganti icon & splash screen"
1. Baca **[CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md)** - Part 2
2. Baca **[resources/README.md](resources/README.md)**
3. Design icon (1024x1024) & splash (2732x2732)
4. Taruh di folder `resources/`
5. Run: `npm run assets:generate`
6. Sync: `npm run sync:android`

### "App saya CORS error saat akses API"
1. Baca **[CORS-FIX.md](CORS-FIX.md)**
2. Update `moriesly-be/server.js` (sudah done!)
3. Deploy backend ke VM
4. Restart backend service
5. Test dari mobile app

### "Saya mau deploy ke Play Store / App Store"
1. Baca **[PANDUAN.md](PANDUAN.md)** - Section "Build untuk Production"
2. Setup signing key (Android)
3. Setup Apple Developer account (iOS)
4. Build signed APK/AAB/IPA
5. Upload ke store

---

## 📁 Struktur Project

```
moriesly-ai (1)/
├── moriesly-apps/              ← WEB APP (TIDAK BERUBAH!)
│   ├── src/
│   ├── dist/                   ← Build output
│   └── package.json
│
├── moriesly-mobile/            ← MOBILE WRAPPER (folder ini)
│   ├── android/                ← Android project
│   ├── ios/                    ← iOS project
│   ├── www/                    ← Copy dari moriesly-apps/dist
│   ├── resources/              ← Icon & splash assets
│   ├── scripts/                ← Helper scripts
│   │   ├── copy-web-build.js
│   │   └── test-cors.js
│   ├── capacitor.config.ts     ← Capacitor config
│   ├── package.json
│   │
│   └── 📚 DOCUMENTATION:
│       ├── INDEX.md            ← File ini
│       ├── QUICK-SETUP.md      ← Setup cepat
│       ├── PANDUAN.md          ← Tutorial lengkap
│       ├── README.md           ← Project overview
│       ├── CAMERA-AND-ICONS.md ← Camera & icons guide
│       ├── CAMERA-IMPLEMENTATION.md ← Code examples
│       └── CORS-FIX.md         ← CORS troubleshooting
│
└── moriesly-be/                ← BACKEND
    ├── server.js               ← Updated dengan CORS fix
    └── DEPLOY-CORS-FIX.md      ← Backend deployment
```

---

## ⚡ Quick Commands

```bash
# Build web app dan copy ke mobile
npm run build:all

# Sync ke Android
npm run sync:android

# Sync ke iOS
npm run sync:ios

# Build web + sync + open Android Studio
npm run android

# Build web + sync + open Xcode
npm run ios

# Generate icon & splash screen assets
npm run assets:generate

# Test CORS dari berbagai origins
npm run test:cors
```

---

## 🎯 Checklist Setup Lengkap

### Initial Setup:
- [ ] `npm install` di moriesly-mobile
- [ ] `npm run build:all` untuk build web
- [ ] `npx cap add android` untuk Android
- [ ] `npx cap add ios` untuk iOS (macOS only)

### Camera Permissions:
- [ ] Edit `android/app/src/main/AndroidManifest.xml`
- [ ] Edit `ios/App/App/Info.plist`
- [ ] Test camera di device
- [ ] Permission popup muncul & works

### App Icons:
- [ ] Design icon.png (1024x1024)
- [ ] Design splash.png (2732x2732)
- [ ] Taruh di `resources/`
- [ ] Install `@capacitor/assets`
- [ ] Run `npm run assets:generate`
- [ ] Verify icon & splash di app

### Backend Integration:
- [ ] Backend CORS updated (server.js)
- [ ] Backend deployed & restarted
- [ ] Test API calls dari mobile
- [ ] No CORS errors

### Testing:
- [ ] Test di Android emulator
- [ ] Test di Android device
- [ ] Test di iOS simulator (macOS)
- [ ] Test di iOS device (macOS)
- [ ] All features working

### Production:
- [ ] Remove `cleartext: true` dari capacitor.config.ts
- [ ] Backend pakai HTTPS
- [ ] Build signed APK/AAB (Android)
- [ ] Build signed IPA (iOS)
- [ ] Test production build
- [ ] Ready for store submission!

---

## 🆘 Need Help?

### Common Issues:

| Problem | Solution | Documentation |
|---------|----------|---------------|
| Camera not working | Check permissions | [CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md) |
| CORS error | Update backend | [CORS-FIX.md](CORS-FIX.md) |
| Icon not updating | Clear build & reinstall | [CAMERA-AND-ICONS.md](CAMERA-AND-ICONS.md) |
| Build failed | Check dependencies | [PANDUAN.md](PANDUAN.md) |
| Web changes not showing | Run `npm run build:all` | [README.md](README.md) |

### Troubleshooting Steps:
1. Check dokumentasi yang relevan di atas
2. Read error message carefully
3. Google the error (biasanya ada solusi)
4. Check Capacitor docs
5. Ask for help dengan error log lengkap

---

## 📞 Support & Resources

### Capacitor Official:
- [Docs](https://capacitorjs.com/docs)
- [Camera Plugin](https://capacitorjs.com/docs/apis/camera)
- [Android Setup](https://capacitorjs.com/docs/android)
- [iOS Setup](https://capacitorjs.com/docs/ios)

### Design Resources:
- [Canva](https://canva.com) - Icon templates
- [IconKitchen](https://icon.kitchen) - Icon generator
- [Android Icon Guidelines](https://developer.android.com/design/ui/mobile/guides/foundations/system-bars)
- [iOS Icon Guidelines](https://developer.apple.com/design/human-interface-guidelines/app-icons)

---

## 🎉 Se
