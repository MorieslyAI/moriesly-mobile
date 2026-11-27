# 📷 Camera Implementation Guide

Panduan implementasi Camera Capacitor di aplikasi Moriesly.

---

## 🎯 Overview

File ini menjelaskan cara mengintegrasikan Capacitor Camera plugin ke dalam kode yang sudah ada di `moriesly-apps`.

**Tujuan:**
- ✅ Support camera di mobile app
- ✅ Tetap support file input di web browser
- ✅ Minimal perubahan kode
- ✅ Backward compatible

---

## 📦 Install Camera Plugin di Web App

**Di folder `moriesly-apps`:**

```bash
cd moriesly-apps
npm install @capacitor/camera @capacitor/core
```

Update `package.json`:
```json
{
  "dependencies": {
    "@capacitor/camera": "^6.0.0",
    "@capacitor/core": "^6.0.0"
  }
}
```

---

## 🔧 Implementation Examples

### Example 1: Basic Camera Usage

```typescript
// moriesly-apps/utils/camera.helper.ts

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';

/**
 * Check apakah running di native platform
 */
export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform();
}

/**
 * Ambil foto dari camera (mobile) atau file input (web)
 */
export async function takePicture(): Promise<string> {
  if (isNativePlatform()) {
    // Mobile: Pakai Capacitor Camera
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      return image.base64String || '';
    } catch (error) {
      console.error('Camera error:', error);
      throw new Error('Failed to take picture');
    }
  } else {
    // Web: Pakai HTML file input
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.capture = 'camera'; // Hint untuk buka camera di mobile browser

      input.onchange = async (e: Event) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (!file) {
          reject(new Error('No file selected'));
          return;
        }

        // Convert to base64
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          // Remove data:image/...;base64, prefix
          const base64Clean = base64.split(',')[1];
          resolve(base64Clean);
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      };

      input.click();
    });
  }
}

/**
 * Pilih foto dari gallery/file
 */
export async function pickImage(): Promise<string> {
  if (isNativePlatform()) {
    // Mobile: Pakai Capacitor Camera dengan source Photos
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Photos,
      });

      return image.base64String || '';
    } catch (error) {
      console.error('Gallery error:', error);
      throw new Error('Failed to pick image');
    }
  } else {
    // Web: Pakai HTML file input
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';

      input.onchange = async (e: Event) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (!file) {
          reject(new Error('No file selected'));
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          const base64Clean = base64.split(',')[1];
          resolve(base64Clean);
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      };

      input.click();
    });
  }
}

/**
 * Tampilkan action sheet: Camera atau Gallery
 */
export async function getImageWithChoice(): Promise<string> {
  if (isNativePlatform()) {
    // Mobile: Bisa pilih Camera atau Photos
    // Atau bisa pakai action sheet native
    return await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Prompt, // Otomatis tanya user
    }).then(img => img.base64String || '');
  } else {
    // Web: Pakai file input aja
    return pickImage();
  }
}
```

---

### Example 2: Update Existing Scan Function

**BEFORE (Web only):**

```typescript
// moriesly-apps/App.tsx
const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const base64 = reader.result as string;
    setUploadedImage(base64);
  };
  reader.readAsDataURL(file);
};

// JSX
<input 
  type="file" 
  accept="image/*" 
  onChange={handleImageUpload}
/>
```

**AFTER (Web + Mobile):**

```typescript
// moriesly-apps/App.tsx
import { takePicture, pickImage, isNativePlatform } from './utils/camera.helper';

const handleImageUpload = async () => {
  try {
    let base64Image: string;

    if (isNativePlatform()) {
      // Mobile: Pakai Capacitor Camera
      base64Image = await takePicture();
    } else {
      // Web: Pakai file input
      base64Image = await pickImage();
    }

    // Add data URL prefix untuk display
    const base64WithPrefix = `data:image/jpeg;base64,${base64Image}`;
    setUploadedImage(base64WithPrefix);
  } catch (error) {
    console.error('Image upload error:', error);
    alert('Failed to upload image');
  }
};

// JSX
{isNativePlatform() ? (
  <button onClick={handleImageUpload}>
    📷 Take Picture
  </button>
) : (
  <input 
    type="file" 
    accept="image/*" 
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setUploadedImage(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    }}
  />
)}
```

---

### Example 3: Scan with Camera or Gallery Choice

```typescript
// moriesly-apps/components/ScanButton.tsx

import React from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';

interface ScanButtonProps {
  onImageScanned: (base64: string) => void;
  scanType: 'food' | 'label' | 'barcode' | 'receipt';
}

export const ScanButton: React.FC<ScanButtonProps> = ({ onImageScanned, scanType }) => {
  const [showOptions, setShowOptions] = React.useState(false);

  const handleCamera = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      if (image.base64String) {
        onImageScanned(image.base64String);
      }
    } catch (error) {
      console.error('Camera error:', error);
    }
  };

  const handleGallery = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Photos,
      });

      if (image.base64String) {
        onImageScanned(image.base64String);
      }
    } catch (error) {
      console.error('Gallery error:', error);
    }
  };

  const handleWebUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = (e: Event) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        const base64Clean = base64.split(',')[1];
        onImageScanned(base64Clean);
      };
      reader.readAsDataURL(file);
    };

    input.click();
  };

  if (Capacitor.isNativePlatform()) {
    // Mobile: Show options
    return (
      <div>
        <button onClick={() => setShowOptions(!showOptions)}>
          📸 Scan {scanType}
        </button>

        {showOptions && (
          <div className="options-modal">
            <button onClick={handleCamera}>
              📷 Take Photo
            </button>
            <button onClick={handleGallery}>
              🖼️ Choose from Gallery
            </button>
            <button onClick={() => setShowOptions(false)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    );
  } else {
    // Web: Direct file input
    return (
      <button onClick={handleWebUpload}>
        📸 Scan {scanType}
      </button>
    );
  }
};
```

---

## 🔄 Integration Workflow

### Step 1: Install Dependencies

```bash
cd moriesly-apps
npm install @capacitor/camera @capacitor/core
```

### Step 2: Create Helper File

Buat file `moriesly-apps/utils/camera.helper.ts` dengan code dari Example 1 di atas.

### Step 3: Update Existing Components

Cari semua tempat yang pakai `<input type="file">` atau `FileReader`, update dengan camera helper.

**Common locations:**
- `App.tsx` - handleImageUpload
- `handleManualScan` function
- `handleSkinScan` function
- Any scan-related functions

### Step 4: Test di Web

```bash
cd moriesly-apps
npm run dev
```

Pastikan file upload masih works di browser.

### Step 5: Build & Test di Mobile

```bash
cd ../moriesly-mobile
npm run build:all
npm run sync:android
```

Test camera functionality di mobile app.

---

## 🎨 UI/UX Recommendations

### Mobile Button Design

```tsx
// Good UX untuk mobile
<button 
  onClick={handleCamera}
  className="w-full py-4 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2"
>
  <span className="text-2xl">📷</span>
  <span>Scan Makanan</span>
</button>
```

### Action Sheet Pattern

```tsx
// Better UX: Show options modal
const showImageOptions = () => {
  // Custom modal atau native action sheet
  const options = [
    { text: 'Take Photo', handler: handleCamera },
    { text: 'Choose from Gallery', handler: handleGallery },
    { text: 'Cancel', handler: () => {} }
  ];
  
  // Show modal with options
};
```

---

## 🐛 Error Handling

```typescript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

async function safeTakePicture(): Promise<string | null> {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
    });

    return image.base64String || null;
  } catch (error: any) {
    // User cancelled
    if (error.message === 'User cancelled photos app') {
      return null;
    }

    // Permission denied
    if (error.message.includes('permission')) {
      alert('Camera permission is required. Please enable it in Settings.');
      return null;
    }

    // Other errors
    console.error('Camera error:', error);
    alert('Failed to take picture. Please try again.');
    return null;
  }
}
```

---

## 📱 Platform-Specific Notes

### Android
- Permission otomatis di-request saat pertama kali pakai camera
- User bisa deny permission, handle error dengan baik
- `usesCleartextTraffic` sudah enabled untuk development

### iOS
- Permission strings sudah ada di `Info.plist`
- Simulator bisa test, tapi gak ada camera (akan error)
- Test di real device untuk camera functionality

### Web Browser
- Pakai HTML5 file input
- `capture="camera"` attribute hint browser untuk buka camera
- Tetap works untuk desktop browser (file picker)

---

## ✅ Testing Checklist

- [ ] Web browser: File input works
- [ ] Web browser: Can select image
- [ ] Web browser: Image uploads correctly
- [ ] Android emulator: Camera permission popup shows
- [ ] Android emulator: Permission grant works
- [ ] Android device: Camera opens
- [ ] Android device: Photo capture works
- [ ] Android device: Gallery selection works
- [ ] iOS simulator: File input fallback works
- [ ] iOS device: Camera permission popup shows
- [ ] iOS device: Camera opens and captures
- [ ] iOS device: Gallery selection works
- [ ] Error handling: Permission denied handled
- [ ] Error handling: User cancel handled

---

## 🚀 Quick Start

```bash
# 1. Install di web app
cd moriesly-apps
npm install @capacitor/camera @capacitor/core

# 2. Copy camera.helper.ts ke utils/
# (Dari Example 1 di atas)

# 3. Update scan functions
# (Ganti file input dengan camera helper)

# 4. Build & test
npm run build
cd ../moriesly-mobile
npm run build:all
npm run sync:android

# 5. Open Android Studio & run
npm run open:android
```

---

## 📚 Resources

- [Capacitor Camera Plugin](https://capacitorjs.com/docs/apis/camera)
- [Camera API Reference](https://capacitorjs.com/docs/apis/camera#api)
- [Permissions Guide](https://capacitorjs.com/docs/guides/permissions)

---

**Happy Coding! 📷✨**