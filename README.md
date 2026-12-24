# pet-ai

# Pet & Animal Care — Offline-First Emergency Guide

An offline-first emergency first-aid guide for pet owners covering **Choking**, **Snake Bites**, **Heat Stroke**, **Poisoning**, and **Wounds & Bleeding** — with custom illustrations, step-by-step interactive checklists, built-in timers, species-specific instructions (Dog & Cat), and one-tap calling of the nearest vet.

## Run on Localhost

```bash
node server.mjs
```

Then open **http://localhost:8080** in your browser.

### Localhost Endpoints
- App: `http://localhost:8080`
- Offline App Bundle (`.zip`): `http://localhost:8080/download/pet-care-offline.zip`
- Android APK Capacitor Project Kit (`.zip`): `http://localhost:8080/download/pet-care-android-apk-kit.zip`

## Building a Real Android `.apk`
Java JDK and the Android SDK are not pre-installed on this machine, so the localhost hub provides:
1. **Install as Offline App (PWA)** directly from Chrome/Edge/Safari (full offline Service Worker caching).
2. **Download Offline Bundle (`.zip`)** containing the standalone `www/` app.
3. **Download Android APK Project Kit (`.zip`)** containing `capacitor.config.json`, `package.json`, `BUILD_APK.md`, and a ready-to-run `.github/workflows/build-apk.yml` that builds a genuine installable `app-debug.apk` automatically in GitHub Actions or locally with JDK 21 + Android SDK.
