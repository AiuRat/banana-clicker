#!/usr/bin/env bash
set -euo pipefail

PROJ="$(cd "$(dirname "$0")" && pwd)"
JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home}"
ANDROID_HOME="${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}"
BUILD_TOOLS="${BUILD_TOOLS:-35.0.0}"
PLATFORM="${PLATFORM:-android-35}"
OUTPUT_APK="${OUTPUT_APK:-$PROJ/NeonClicker.apk}"

BT="$ANDROID_HOME/build-tools/$BUILD_TOOLS"
ANDROID_JAR="$ANDROID_HOME/platforms/$PLATFORM/android.jar"

[[ -x "$JAVA_HOME/bin/javac" ]] || { echo "javac not found in $JAVA_HOME" >&2; exit 1; }
[[ -d "$BT" ]] || { echo "build-tools not found: $BT" >&2; exit 1; }
[[ -f "$ANDROID_JAR" ]] || { echo "android.jar not found: $ANDROID_JAR" >&2; exit 1; }

export JAVA_HOME
export PATH="$JAVA_HOME/bin:$PATH"

# Signing config from keystore.properties (gitignored) or env vars
KEYSTORE_PATH="${KEYSTORE_PATH:-}"
KEY_ALIAS="${KEY_ALIAS:-}"
KEYSTORE_PASSWORD="${KEYSTORE_PASSWORD:-}"
KEY_PASSWORD="${KEY_PASSWORD:-}"

PROPS="$PROJ/keystore.properties"
if [[ -f "$PROPS" ]]; then
  while IFS='=' read -r k v; do
    k="$(echo "$k" | xargs)"
    v="$(echo "$v" | xargs)"
    [[ -z "$k" || "$k" == \#* ]] && continue
    case "$k" in
      storeFile) [[ -z "$KEYSTORE_PATH" ]] && KEYSTORE_PATH="$v" ;;
      keyAlias) [[ -z "$KEY_ALIAS" ]] && KEY_ALIAS="$v" ;;
      storePassword) [[ -z "$KEYSTORE_PASSWORD" ]] && KEYSTORE_PASSWORD="$v" ;;
      keyPassword) [[ -z "$KEY_PASSWORD" ]] && KEY_PASSWORD="$v" ;;
    esac
  done < "$PROPS"
fi

if [[ -z "$KEYSTORE_PATH" ]]; then
  KEYSTORE_PATH="$PROJ/neon-clicker.keystore"
elif [[ "$KEYSTORE_PATH" != /* ]]; then
  KEYSTORE_PATH="$PROJ/$KEYSTORE_PATH"
fi
KEY_ALIAS="${KEY_ALIAS:-neonclicker}"

if [[ -z "$KEYSTORE_PASSWORD" ]]; then
  echo "ERROR: Set KEYSTORE_PASSWORD or create local keystore.properties (never commit it)." >&2
  exit 1
fi
KEY_PASSWORD="${KEY_PASSWORD:-$KEYSTORE_PASSWORD}"

BUILD="$PROJ/build"
rm -rf "$BUILD"
mkdir -p "$BUILD/compiled_res" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"

echo "[1/6] Compiling resources with aapt2..."
"$BT/aapt2" compile --dir "$PROJ/res" -o "$BUILD/compiled_res/res.zip"

echo "[2/6] Linking resources and assets with aapt2..."
"$BT/aapt2" link -I "$ANDROID_JAR" \
  --manifest "$PROJ/AndroidManifest.xml" \
  -A "$PROJ/assets" \
  --java "$BUILD/gen" \
  --auto-add-overlay \
  -o "$BUILD/unsigned.apk" \
  "$BUILD/compiled_res/res.zip"

echo "[3/6] Compiling Java sources with javac..."
JAVA_FILES=()
while IFS= read -r f; do JAVA_FILES+=("$f"); done < <(find "$PROJ/src" "$BUILD/gen" -name '*.java')
"$JAVA_HOME/bin/javac" -encoding UTF-8 -source 11 -target 11 -classpath "$ANDROID_JAR" -d "$BUILD/classes" "${JAVA_FILES[@]}"

echo "[4/6] Converting bytecode to DEX with d8..."
CLASS_FILES=()
while IFS= read -r f; do CLASS_FILES+=("$f"); done < <(find "$BUILD/classes" -name '*.class')
"$BT/d8" --min-api 26 --lib "$ANDROID_JAR" --output "$BUILD/dex" "${CLASS_FILES[@]}"

echo "[5/6] Packaging classes.dex and aligning APK..."
cp "$BUILD/unsigned.apk" "$BUILD/with_dex.apk"
(cd "$BUILD/dex" && "$JAVA_HOME/bin/jar" uf "$BUILD/with_dex.apk" classes.dex)
"$BT/zipalign" -f -p 4 "$BUILD/with_dex.apk" "$BUILD/aligned.apk"

echo "[6/6] Signing APK with apksigner..."
if [[ ! -f "$KEYSTORE_PATH" ]]; then
  "$JAVA_HOME/bin/keytool" -genkeypair -v -keystore "$KEYSTORE_PATH" \
    -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KEYSTORE_PASSWORD" -keypass "$KEY_PASSWORD" \
    -dname "CN=NeonClicker, OU=Game, O=NeonClicker, C=RU"
fi

rm -f "$OUTPUT_APK" "$OUTPUT_APK.idsig"
"$BT/apksigner" sign --ks "$KEYSTORE_PATH" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KEYSTORE_PASSWORD" --key-pass "pass:$KEY_PASSWORD" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out "$OUTPUT_APK" "$BUILD/aligned.apk"

"$BT/apksigner" verify --verbose "$OUTPUT_APK" | head -n 12
ls -lh "$OUTPUT_APK"
