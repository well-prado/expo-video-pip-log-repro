# expo-video-pip-log-repro

Minimal app for an `expo-video` bug on Android: an app that never uses picture-in-picture still logs

```
E ExpoVideo: Current activity does not support picture-in-picture. Make sure you have configured the `expo-video` config plugin correctly.
```

whenever a `VideoView` is attached, detached or sent to fullscreen.

## Setup

- Expo SDK 58 (`expo` 58.1.3, `expo-video` 58.0.14, `react-native` 0.88.2).
- Picture-in-picture is off on purpose: the `expo-video` plugin entry in `app.json` has no `supportsPictureInPicture`, and the `VideoView` has no `startsPictureInPictureAutomatically`.
- `App.js` has one `VideoView` and a button that unmounts and mounts it.

## Steps

1. `npm install`
2. `npx expo run:android` on an Android 8+ emulator or device that has the picture-in-picture system feature (an API 36 arm64 emulator here).
3. In another terminal: `adb logcat ExpoVideo:E '*:S'`
4. Press Unmount, then Mount, a few times. Open the player's fullscreen button and leave fullscreen.

## Expected

Nothing is logged. The app never asked for picture-in-picture.

## Actual

The error above is logged on every attach, detach and fullscreen change (once when the app opens, twice on Unmount, once on Mount, once when entering fullscreen and once when leaving it). The system also logs the rejected call:

```
W ActivityTaskManager: java.lang.IllegalStateException: setPictureInPictureParams: Current activity does not support picture-in-picture.
```

The app does not crash and the video plays.
