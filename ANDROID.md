# Android APK build

The browser build and Android APK use the same game client. Online rooms connect to the shared Render WebSocket endpoint configured by `VITE_MULTIPLAYER_WS_URL`; the APK bundles the game client so offline matches do not require the website.

## Build an APK

GitHub Actions builds a debug APK on pushes to `battle-royale-mobile-pwa` and on manual workflow dispatch:

1. Open the repository's **Actions** tab.
2. Select **Android APK**.
3. Open a completed run and download the `erangel-strike-android-apk` artifact.
4. Extract the ZIP and install `app-debug.apk` on Android.

The APK uses the Render endpoint `wss://erangel-strike-online.onrender.com/ws`. The web build uses same-origin secure WebSockets by default. Both clients must use the same server origin to share rooms.

A persistent always-on multiplayer server requires a paid Render web-service plan. The currently linked Render service is on the Free plan and may sleep; upgrading its plan is a separate billing change.
