# Progress checklist

Companion to [PLAN.md](PLAN.md). Tick items as they are verified on disk / on the device. The Android project now lives in `mobile/`, so gradle commands run from there.

## Part 1 — Project & environment

- [x] 1.1 Shell env: `ANDROID_HOME` + `platform-tools` on PATH (`~/.zshrc`)
- [x] 1.2 Root `build.gradle` only declares the plugin
- [x] 1.3 `gradle/libs.versions.toml` pinned to API-17-compatible versions
- [x] 1.4 `app/build.gradle`: minSdk 17, Java 8, dependencies from catalog
- [x] 1.5 Manifest (INTERNET, no backup rules), MaterialComponents theme, plain `MainActivity`, `androidTest` removed
- [x] 1.6 `./gradlew assembleDebug` → BUILD SUCCESSFUL, APK reports `minSdkVersion 17`
- [ ] 1.7 Device connection (USB works but drops often: check the cable / dock contacts)
  - [x] udev rule `/etc/udev/rules.d/51-android.rules` for vendor `067e`; user in `plugdev`
  - [x] CN51: Developer options → USB debugging on; USB mode MTP/PTP (not mass storage)
  - [x] Accept the RSA prompt on first connection; `adb devices` shows `device`
  - [x] `./gradlew installDebug` and launch → home screen on the device, no crash, no verifier errors
  - [ ] Scanner: Virtual Wedge enabled, suffix = Enter; test in a text field
- [x] 1.8 `git init` + first commit

## Part 4 — App steps

- [x] Step 0 Skeleton compiles (device install pending 1.7)
- [x] Step 1 Models + `Category` enum ([step-01-models.md](steps/step-01-models.md))
- [x] Step 2 `InventoryApi`, `ApiCallback`, `MockInventoryApi` + JUnit test ([step-02-api-mock.md](steps/step-02-api-mock.md))
- [x] Step 3 `App` + `SessionStore` ([step-03-app-and-session-store.md](steps/step-03-app-and-session-store.md)) — log tag is `Inventory`, so use `adb logcat -s Inventory`
- [x] Step 4 `MainActivity` home screen ([step-04-home-screen.md](steps/step-04-home-screen.md)) — verified on emulator `cn51-api17`; Gson downgraded to 2.8.9 (VerifyError on API 17)
- [x] Step 5 `ScannerInput` + `WedgeScannerInput` ([step-05-wedge-scanner.md](steps/step-05-wedge-scanner.md))
- [x] Step 6 `SessionActivity` list ([step-06-session-list.md](steps/step-06-session-list.md))
- [x] Step 7 Register unknown product dialog ([step-07-new-product-dialog.md](steps/step-07-new-product-dialog.md))
- [x] Step 8 Send / Cancel ([step-08-send-cancel.md](steps/step-08-send-cancel.md))
- [x] Step 9 `InventoryActivity` ([step-09-inventory.md](steps/step-09-inventory.md))
- [x] Step 10 `ProductDetailActivity` ([step-10-product-detail.md](steps/step-10-product-detail.md))
- [x] Step 11 CN51 polish (emulator part: wedge accepts Enter / numpad Enter / Tab / newline, screen stays on while scanning, Up arrow) — device checks in [CN51.md](CN51.md)
- [x] Step 12 `HttpInventoryApi` + home screen **Server** setting (tested with `MockWebServer` and a fake backend on the emulator; real backend pending). Multidex enabled: the app passed 64K methods with OkHttp.


Until 1.7 is done, steps 1–3 are verifiable with `./gradlew test` on the desktop; steps 4+ can be
smoke-tested in an emulator (`API 17` system image) or wait for the device.

## Part 5 — API (`api/`)

- [x] Go + echo + Postgres, all 6 endpoints of [API.md](API.md), batch insert is atomic; integration tests against a real Postgres
- [x] `docker compose up` (api + postgres) builds and answers
- [x] Users, bearer-token login, admin/user roles, audit log (`/activity`), user on every batch, JSON request logs, login rate limit, security headers, body limit, server timeouts
- [x] Web UI at `/web/` (inventory, history, entry/usage sessions, users, activity, password), checked in headless Chrome, desktop + phone width, pt-BR + en
- [x] Unknown barcodes: `/lookup` (Open Food/Products/Beauty Facts), cached, photos re-served over HTTP; web form prefills
- [x] Recipe suggestions (`/recipes/suggest`, web tab Receitas) via an OpenAI-compatible API; checked with a fake model
- [ ] Point `RECIPES_*` at Open WebUI (API key + model) and try real suggestions
- [x] App: login screen + `Authorization` header + 401 → back to login; logout in the menu; checked on the `cn51-api17` emulator against a local API
- [x] Edit/delete products (delete only without history), product photo upload, undo a sent session (sender or admin); web UI for all of it
- [x] App: register dialog filled from `/lookup` (with photo), who sent each movement in the history, Entrada/Consumo switch, Receitas screen; checked on the `cn51-api17` emulator
- [ ] Point the app (Server setting) at the real API from the emulator / CN51
- [x] Deploy on the home server
- [x] Real client IP behind a reverse proxy (`TRUSTED_PROXIES`)
- [x] API uses its own database user, nightly database backups
- [ ] CN51 on Wi-Fi, logged in to the real server, real scans (`docs/CN51.md` parts 3–5)
