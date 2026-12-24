# Build a Real Android `.apk` for Pet & Animal Care

Your downloaded kit includes the complete offline-first `www/` app plus Capacitor configuration and a GitHub Actions workflow so you can generate a genuine installable `.apk`.

## Option 1 — Build Free in the Cloud (No Android Studio Needed)
1. Create a new GitHub repository and upload the contents of this folder (`www/`, `package.json`, `capacitor.config.json`, and `.github/`).
2. Open the **Actions** tab on GitHub and run **Build Android APK**.
3. When it finishes (~3 minutes), download **`pet-and-animal-care-debug-apk`** (`app-debug.apk`) and install it on your Android phone.

## Option 2 — Build Locally (Requires Node.js + Java JDK 21 + Android SDK)
```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug   # Windows: gradlew.bat assembleDebug
```
The compiled APK will be located at:
`android/app/build/outputs/apk/debug/app-debug.apk`

## Option 3 — Install Directly Today Without an APK (PWA)
Run `node server.mjs` on your computer (or host the `www/` folder on HTTPS such as Netlify/GitHub Pages), open it in Android Chrome, and tap **Menu (⋮) → Install app / Add to Home screen**. It caches all 5 guides, illustrations, and one-tap vet calling offline immediately.
