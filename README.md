# KISAN Smart Farming

KISAN is a light-themed Expo farming companion for crop guidance, weather, fertilizer planning, pest reference, cash-crop comparison, government schemes, and field tips.

## Run locally

```bash
pnpm install
pnpm --filter @workspace/kisan-smart-farming run dev
```

Open the Expo preview with Expo Go or use the QR code shown by the workflow.

## Build an Android APK with GitHub

The Replit workspace does not include a local Android SDK. The repository includes a GitHub Actions workflow that generates the native Android project and builds a release APK on a GitHub-hosted runner.

1. Push the repository to GitHub.
2. Open **Actions → Build KISAN Android APK**.
3. Choose **Run workflow**.
4. Download the `kisan-smart-farming-release` artifact from the completed run.

The build uses the logo at `artifacts/kisan-smart-farming/assets/images/icon.png` for the app icon and the Android package `com.karingunikhil.kisan`.