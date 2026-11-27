import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.moriesly.ai",
  appName: "Moriesly AI",
  webDir: "www",
  server: {
    androidScheme: "https",
    // Production mobile traffic must use HTTPS only.
    cleartext: false,
    hostname: "localhost",
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    FirebaseAuthentication: {
      skipNativeAuth: true,
      providers: ['google.com'],
    },
    GoogleAuth: {
      scopes: ['email', 'profile'],
      serverClientId: '785071709410-54r4g0oh0lvc3l2515ina9g6g3rssh3e.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    },
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#09090b",
      showSpinner: false,
      androidSpinnerStyle: "small",
      iosSpinnerStyle: "small",
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: "dark",
      backgroundColor: "#09090b",
    },
    Camera: {
      permissions: {
        camera: "Camera access is required for scanning food items.",
        photos: "Photo library access is required to select images.",
      },
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;
