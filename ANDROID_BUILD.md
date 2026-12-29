# Cluckhaven Android Build Guide (.apk & Google Play .aab)

This project is already converted into a complete **Capacitor 7 Android app** inside the `/android` folder with:
- Package ID: `com.cluckhaven.farm`
- App name: **Cluckhaven**
- Android target SDK: **API 35 (Android 15)** — ready for Google Play Store submission
- Custom launcher icons (adaptive round/square) and warm cream splash screens across all densities (`mdpi` through `xxxhdpi`)
- Offline-ready Progressive Web App (PWA) manifest & service worker

---

## Option 1: Build `.apk` automatically on GitHub (No Android Studio needed)

1. Push this project to a GitHub repository.
2. Open the **Actions** tab on GitHub.
3. The included workflow `.github/workflows/android-build.yml` runs automatically (or click **Run workflow**).
4. Download the generated artifacts:
   - `cluckhaven-debug-apk` (`app-debug.apk`) — install directly on any Android phone
   - `cluckhaven-release-aab` (`app-release.aab`) — bundle base for Google Play Console

---

## Option 2: Build & sign locally in Android Studio (Required for Google Play upload)

1. Make sure you have **Node.js 20+** and **Android Studio** installed.
2. Sync the web build into the Android project:
   ```bash
   npm install
   npm run android:sync
   ```
3. Open the native Android project:
   ```bash
   npm run android:open
   ```
4. Build your package in Android Studio:
   - **Test APK**: `Build → Build Bundle(s) / APK(s) → Build APK(s)`
   - **Google Play Store `.aab`**: `Build → Generate Signed Bundle / APK...` → choose **Android App Bundle** → create/select your upload keystore (`.jks`) → choose **release**.
5. Upload the signed `app-release.aab` in **Google Play Console** (`Release → Production` or `Internal testing`).

---

## Option 3: Quick command-line Gradle build

```bash
npm run android:sync
cd android
./gradlew assembleDebug    # outputs android/app/build/outputs/apk/debug/app-debug.apk
./gradlew bundleRelease    # outputs android/app/build/outputs/bundle/release/app-release.aab
```

> **Note on Play Store signing**: Google Play requires release `.aab` files to be signed with your private upload key before uploading. Keep your keystore file and password backed up safely outside the repository.
