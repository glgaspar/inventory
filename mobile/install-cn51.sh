#!/usr/bin/env bash
# Builds the app and installs it on the CN51 over USB, then opens it.
# The CN51's USB link drops and comes back often, so every step retries.
# Keeps the app's data (server, login, unsent session): it's an update, not a fresh install.
#
#   mobile/install-cn51.sh                 # the CN51
#   ANDROID_SERIAL=emulator-5554 mobile/install-cn51.sh
set -euo pipefail
cd "$(dirname "$0")"

export ANDROID_SERIAL=${ANDROID_SERIAL:-325X1400515}
ADB=${ADB:-$HOME/Android/Sdk/platform-tools/adb}
APK=app/build/outputs/apk/debug/app-debug.apk
PKG=com.pessimaideia.inventory

echo "Building…"
./gradlew -q assembleDebug

for try in $(seq 1 10); do
  echo "Waiting for $ANDROID_SERIAL (try $try/10)… plug it in / put it on the dock"
  timeout 120 "$ADB" wait-for-device || continue
  if timeout 180 "$ADB" install -r "$APK"; then
    # With the screen off, input does nothing: power on only if it's off, then Menu unlocks.
    if ! timeout 20 "$ADB" shell dumpsys power | grep -q "mScreenOn=true"; then
      timeout 20 "$ADB" shell input keyevent 26 || true
      sleep 1
    fi
    timeout 20 "$ADB" shell input keyevent 82 || true
    timeout 20 "$ADB" shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 >/dev/null || true
    echo "Installed. On the home screen you should see “Da lista de compras”."
    exit 0
  fi
  echo "Install failed (USB dropped?), retrying in 3 s"
  sleep 3
done
echo "Gave up after 10 tries. Check the cable/dock and that USB debugging is on." >&2
exit 1
