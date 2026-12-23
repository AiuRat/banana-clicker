# Neon Banana Clicker 🍌

Лёгкий неоновый Android-кликер в духе Cookie Clicker: один `WebView` с HTML/CSS/JS и минимальная Java-обёртка **без Gradle** — APK собирается напрямую через утилиты Android SDK (`aapt2`, `javac`, `d8`, `zipalign`, `apksigner`).

- **Package:** `com.bananaclicker.neon`
- **Версия:** `1.1.1` (`versionCode 3`)
- **Android:** `minSdk 26` (Android 8.0+), `targetSdk 35`

## Что внутри
- **12 типов зданий** — от Автокурсора и Обезьянки до Портала измерений и Машины времени (`×1` / `×10` / `Max`).
- **Улучшения** — клик, криты, золотые бананы, глобальные множители БПК и 3 тира `×2` для каждого здания.
- **24 достижения** и визуальная волна «молока», комбо-множитель, случайные золотые бананы и бегущая строка новостей.
- **Вознесение (престиж)** с небесными фишками (`heavenlyChips`).
- **Звук и вибрация** — синтез через Web Audio API + нативный `Vibrator` (`VIBRATE`).
- **Сохранение прогресса** через `SharedPreferences` + JS-мост `BananaNative`.
- **Edge-to-edge и стабильность WebView** — аккуратные safe insets, пересоздание WebView при `onRenderProcessGone`, без принудительного `LAYER_TYPE_HARDWARE` (исправляет вылеты на MediaTek/Mali).

## Структура проекта
```text
banana-clicker/
├── AndroidManifest.xml
├── build-apk.ps1                  # Сборка и подпись APK через Android SDK CLI
├── keystore.properties.example    # Шаблон локального конфига подписи
├── assets/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── res/                           # Иконка и базовые ресурсы/тема
└── src/com/bananaclicker/neon/
    └── MainActivity.java          # WebView, safe insets, вибро и сохранения
```

## Как собрать APK (Windows / PowerShell)
Понадобятся **JDK 17** и **Android SDK** (`build-tools 35.0.0`, `platforms/android-35`).

1. Скопируйте шаблон подписи (файл `keystore.properties` и сам `*.keystore` игнорируются git):
   ```powershell
   Copy-Item keystore.properties.example keystore.properties
   ```
   и укажите свой пароль в `keystore.properties` (или передайте через переменные окружения `$env:KEYSTORE_PASSWORD` / `$env:KEY_PASSWORD`, либо введите интерактивно).
2. Запустите сборку:
   ```powershell
   .\build-apk.ps1 -JdkPath "C:\path\to\jdk17" -SdkPath "C:\path\to\Android\Sdk"
   ```
   Если `JAVA_HOME` и `ANDROID_HOME` (или стандартный `%LOCALAPPDATA%\Android\Sdk`) уже настроены, параметры можно опустить:
   ```powershell
   .\build-apk.ps1
   ```
3. Если keystore ещё не существует, скрипт сгенерирует новый. Готовый файл `NeonBananaClicker.apk` появится в корне проекта.

## Лицензия
[MIT](LICENSE)
