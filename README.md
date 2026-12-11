<div align="center">
  <img src="logo.png" alt="Steam Account Manager App logo" width="180">
  <br>
   <h1>Steam Account Manager App</h1>
   <small><em><font color="#6e7781">This project is not affiliated with, sponsored by, or endorsed by Valve Corporation or Steam. It is an independent, community-run tool.</font></em></small>
</div>

<p align="center">
  <a href="https://github.com/D4gkan/Steam-Account-Manager-App/releases/tag/v1.1.1"><img src="https://img.shields.io/github/v/release/D4gkan/Steam-Account-Manager-App?include_prereleases&label=version&color=2ea44f&style=plastic" alt="Current version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/D4gkan/Steam-Account-Manager-App?color=blue&style=plastic" alt="MIT License"></a>
</p>
<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/Windows-10%2F11-0078D6?logo=windows&logoColor=white&style=plastic" alt="Windows"></a>
  <a href="#installation"><img src="https://img.shields.io/badge/Linux-x64-FCC624?logo=linux&logoColor=black&style=plastic" alt="Linux"></a>
  <a href="#installation"><img src="https://img.shields.io/badge/Android-9%2B-3DDC84?logo=android&logoColor=white&style=plastic" alt="Android"></a>
</p>

Steam Account Manager App helps you manage multiple Steam accounts from one place. Its intended use is to manage multiple Steam accounts across various websites, mainly for trading and marketplace workflows.

Each account gets its own persistent browser profile. That keeps cookies, website sessions, local storage, and supported extension state separated, so you can work with several accounts without mixing their sessions. The app does not automate trades, bypass Steam security, or replace Steam Guard: you sign in and confirm security prompts yourself.

## Downloads for v1.1.1 (prerelease)

| Platform | Download |
| --- | --- |
| Windows 10/11 x64 | [SAMApp-1.1.1-Windows-x64.exe](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Windows-x64.exe) |
| Linux x64 · Debian or Ubuntu | [SAMApp-1.1.1-Linux-amd64.deb](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Linux-amd64.deb) |
| Linux x64 · AppImage | [SAMApp-1.1.1-Linux-x64.AppImage](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Linux-x64.AppImage) |
| Android 9+ · separate test app | [SAMApp-1.1.1-Android-debug.apk](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Android-debug.apk) |

**Android users** should keep their existing app installed. The debug APK installs alongside the release app and starts with its own empty profiles.

Windows and Linux bundle CSFloat 5.19.4. SAMApp stages its background worker under a package-specific filename so Chromium can load the updated trade-status code for each account. Android pins Mozilla’s 5.19.4 package and checks its SHA-256 before installation.

## What you can do

- Create and manage separate profiles for multiple Steam accounts.
- Open the same set of trading and marketplace websites for one account or several accounts at once.
- Select the websites you need and control the order in which their tabs open.
- Reuse existing browser tabs and sessions instead of logging in again every time.
- Keep account browser data persistent between app launches.
- Detect the Steam identity in an account browser after you open your Steam profile.
- Add, edit, remove, and reorder entries in the shared website catalog.
- Add website icons, with placeholders available when an icon cannot be fetched.
- Use bundled browser extensions for supported workflows, including BetterFloat, CS.Money, CS2 Trader, CSFloat Market Checker, Proton VPN, Skins.com Marketplace, Trade Token Sync, and CSGOEmpire Quick Buy.
- Inspect extension package information and diagnostics from the desktop app.
- Lock the Android app with a PIN or biometric authentication.
- Keep Android website sessions isolated per account and website.

The desktop app uses Electron and Chromium. The Android app uses GeckoView and keeps its browser profiles separate from the desktop app. Desktop and Android sessions are independent, so you may need to sign in again when moving between them.

## Installation

### Windows

1. Download [SAMApp-1.1.1-Windows-x64.exe](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Windows-x64.exe).
2. Run the installer. It is a per-user installer, so administrator access is normally not required.
3. Choose an installation directory and let the installer create the Start Menu and desktop shortcuts.
4. Open Steam Account Manager App and add your first account.
5. Complete Steam login and Steam Guard in the account browser window. Do not enter your Steam password into the manager itself.

The Windows installer is currently not code-signed, so Windows SmartScreen may show an extra confirmation. Confirm the publisher and file source before continuing.

### Linux

#### Debian or Ubuntu

1. Download [SAMApp-1.1.1-Linux-amd64.deb](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Linux-amd64.deb).
2. Open a terminal in the download directory.
3. Install the package:

   ```bash
   sudo apt install ./SAMApp-1.1.1-Linux-amd64.deb
   ```

4. Start the app from your application menu, or run:

   ```bash
   steam-account-manager-app
   ```

#### AppImage

1. Download [SAMApp-1.1.1-Linux-x64.AppImage](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Linux-x64.AppImage).
2. Open a terminal in the download directory and make it executable:

   ```bash
   chmod +x "SAMApp-1.1.1-Linux-x64.AppImage"
   ```

3. Launch it:

   ```bash
   ./"SAMApp-1.1.1-Linux-x64.AppImage"
   ```

The Linux build is intended for x64 desktop systems. If the AppImage does not start, try the Debian package on a compatible Debian or Ubuntu system and check that your desktop has the libraries and sandbox support required by Electron and Chromium.

### Android

1. Download [SAMApp-1.1.1-Android-debug.apk](https://github.com/D4gkan/Steam-Account-Manager-App/releases/download/v1.1.1/SAMApp-1.1.1-Android-debug.apk).
2. Open the APK on your Android device.
3. If Android asks, allow your browser or file manager to install apps from that source.
4. Confirm the installation and open Steam Account Manager App.
5. Create an account profile, then sign in to Steam and each website inside its own session.
6. Set a PIN or enable biometrics from the app security settings if you want to protect the manager when it is closed.

You can also install the APK with Android Debug Bridge:

```bash
adb install SAMApp-1.1.1-Android-debug.apk
```

An in-place update requires an APK signed with your existing release key. Uninstalling the release app deletes its local profiles and sessions.

## Using the app

### Desktop workflow

1. Select **Add account** and give the account a recognizable name.
2. Open the account browser and complete Steam sign-in and Steam Guard manually.
3. Open the Steam profile for that account. The manager uses the detected Steam identity to associate the browser with the account; use **Retry / refresh identity** if necessary.
4. Select one or more account rows.
5. Select the websites you want to open. Reorder the selection strip with drag and drop or its arrow controls.
6. Choose **Open selected websites**. The manager creates or reuses the requested tabs for each selected account.
7. Close the dashboard when you are finished. Account browsers can continue running, and their sessions remain available the next time you open the manager.

### Android workflow

Android stores local account information and a separate GeckoView browser profile for each account and website pair. Give each profile a clear name, open the websites you need, and complete their sign-ins inside the correct account session. Steam sign-in and marketplace sign-ins remain separate, and desktop browser sessions cannot be migrated automatically to Android.

### Important session notes

- The manager never asks for or stores Steam passwords. Enter credentials only on the official Steam or website sign-in page.
- Existing sessions can expire or be revoked by Steam or third-party websites.
- Deleting an account removes local browser data and sessions; it does not delete the Steam account.
- Closing the manager does not automatically close desktop account browser windows.
- Extensions being installed or loaded does not guarantee that a third-party website is authenticated or working.
- The app does not provide trade automation, cookie export, credential export, or an Always Online feature.

## Privacy and local data

Desktop data is stored locally at `%APPDATA%/SteamAccountManagerApp` on Windows and at `$XDG_CONFIG_HOME/SteamAccountManagerApp` or `~/.config/SteamAccountManagerApp` on Linux. Android data is managed by Android's app storage.

The app uses isolated local browser profiles, SQLite, and a restricted Electron preload API. It does not send your Steam password to the manager. Review the [desktop architecture](Desktop/ARCHITECTURE.md), [limitations](Desktop/LIMITATIONS.md), and [third-party notices](Desktop/THIRD-PARTY-NOTICES.md) for more detail.

## Uninstalling

- **Windows:** uninstall from Windows Settings or the app's uninstaller. The prompt lets you keep or erase local account browsers, cookies, extension settings, and cached data. Keeping data is the default.
- **Debian/Ubuntu:** remove the package through your package manager. Use the included `uninstall-linux.sh` helper when you also want to choose whether local data should be erased.
- **AppImage:** deleting the AppImage does not remove app data. Download [uninstall-linux.sh](https://github.com/D4gkan/Steam-Account-Manager-App/blob/v1.1.1/Desktop/packaging/uninstall-linux.sh) from the tagged source and run `bash uninstall-linux.sh --appimage "/absolute/path/SAMApp-1.1.1-Linux-x64.AppImage"`.
- **Android:** uninstalling the app removes its local data and sessions.

Close the manager and all account browser windows before erasing data.

## Build from source

Source builds are intended for contributors and developers. Packaged releases already include Electron, Chromium, SQLite, the native bridge, and the supplied extensions.

### Desktop development

Requirements: Node.js/npm and a graphical desktop. Run from `Desktop/`:

```bash
npm ci
npm run build:native
npm run build
npm start
```

For a Linux package, build on Linux from `Desktop/`:

```bash
bash packaging/linux-build.sh
```

For Windows packaging, use PowerShell from `Desktop/`:

```powershell
npm ci
npm run package:win
```

Useful checks are `npm run typecheck`, `npm test`, `npm run test:database`, and `npm run test:browser`.

### Android development

Requirements: JDK 21 and Android SDK 36. Run from `Mobile/`:

```bash
./gradlew testDebugUnitTest lintDebug assembleDebug
./gradlew assembleRelease
```

On Windows, use `gradlew.bat` instead of `./gradlew`. Release signing requires the `SAMAPP_RELEASE_*` environment variables or a local, ignored `Mobile/keystore.properties` file. Never commit signing keys or passwords.

## Contributing

Found a bug, have a feature idea, or need support for another website? Please [open an issue](https://github.com/D4gkan/Steam-Account-Manager-App/issues) with clear reproduction steps, your operating system, app version, and relevant logs. Do not include Steam passwords, session cookies, access tokens, or private account information.

For code, documentation, translations, and new features, feel free to open a [pull request](https://github.com/D4gkan/Steam-Account-Manager-App/pulls). Keep changes focused, explain the user-facing benefit, and include tests or verification steps where practical.

## License

The app's own code is released under the [MIT License](LICENSE). Bundled libraries, browser runtimes, and extensions retain their own licenses; see [third-party notices](Desktop/THIRD-PARTY-NOTICES.md).
