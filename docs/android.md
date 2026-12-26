# Android app

The Android app is this website inside a [Capacitor](https://capacitorjs.com)
shell. The built site is packaged in the app, so it works with no signal. A
change to the site therefore reaches app users only through a new Play upload.

It has no ads, accounts or analytics. `public/index.html` skips Google Analytics
in the app, and the privacy policy says so. Change both together.

## Build and run

You need Node 26, JDK 21 and the Android SDK (Android Studio includes the last
two).

```bash
yarn install
yarn android:sync
npx cap open android
```

Run `yarn android:sync` before every build. Without it, the app contains the
previous version of the site.

## Before the first upload

1. **App ID.** It is `com.bpp.camexcalc`, and it can never change once uploaded.
   To change it first, edit `capacitor.config.json`, `android/app/build.gradle`,
   `android/app/src/main/res/values/strings.xml`, and the package name and folder
   of `MainActivity.java`.
2. **Upload key.** Create one, and keep it and its passwords backed up outside
   this repository:

   ```bash
   keytool -genkeypair -v -keystore camexcalc-upload.jks -alias camexcalc -keyalg RSA -keysize 2048 -validity 10000
   ```

3. **Signing details.** Create `android/keystore.properties`, which git ignores.
   A relative `storeFile` is relative to `android/`; use forward slashes on
   Windows too.

   ```
   storeFile=/path/to/camexcalc-upload.jks
   storePassword=...
   keyAlias=camexcalc
   keyPassword=...
   ```

4. **Website.** Deploy it, so the privacy policy URL works.

## Each release

1. Raise `versionCode` in `android/app/build.gradle` by one. Change `version` in
   `package.json` when the app itself changed.
2. Run `yarn android:sync`.
3. Build the bundle, then upload
   `android/app/build/outputs/bundle/release/app-release.aab` to Play Console:

   ```bash
   cd android && ./gradlew bundleRelease
   ```

## Check on a phone

- In airplane mode, the app opens with its script fonts and leather background.
- The header sits below the status bar, and the status bar icons are readable.
- Back goes from About to the calculator, and from the calculator leaves the app.
- The email link on the Contact page opens an email app.
- The keyboard does not hide the flash guide number box.

## Play listing

| Field | Value |
|---|---|
| App name | Camera Exposure Calculator |
| Short description | Find the right exposure without a light meter, plus flash distance. Offline. |
| Category | Photography |
| Icon | `docs/play-store/icon-512.png` |
| Privacy policy | https://www.camexcalc.com/Privacy |
| Contains ads | No |
| Data safety | No data collected or shared |

Full description:

```
No light meter? No problem. Set your aperture, shutter speed and ISO, and see the light level they are right for, from bright sun on snow to a distant skyline at night. Adjust until it matches the light around you, then set your camera.

Made for film cameras, old cameras and anyone learning exposure. It applies the Sunny 16 rule for you.

FLASH DISTANCE
Enter your flash's guide number at ISO 100 to get the right distance to your subject, in meters and feet, for your aperture and ISO.

WORKS ANYWHERE
Everything runs on your phone, with no signal needed. No ads, no account, no tracking.
```

Still to make: phone screenshots and a 1024 x 500 feature graphic.
