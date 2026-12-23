param(
    [string]$JdkPath = $env:JAVA_HOME,
    [string]$SdkPath = $(if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { $env:ANDROID_SDK_ROOT }),
    [string]$BuildToolsVersion = "35.0.0",
    [string]$PlatformVersion = "android-35",
    [string]$KeystorePath = "",
    [string]$KeyAlias = "",
    [string]$KeystorePassword = $env:KEYSTORE_PASSWORD,
    [string]$KeyPassword = $env:KEY_PASSWORD,
    [string]$OutputApk = "NeonBananaClicker.apk"
)

$ErrorActionPreference = "Stop"

$proj = $PSScriptRoot

if ([string]::IsNullOrWhiteSpace($JdkPath)) {
    throw "JDK path not found. Set JAVA_HOME or pass -JdkPath."
}
if ([string]::IsNullOrWhiteSpace($SdkPath)) {
    $defaultSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
    if (Test-Path $defaultSdk) {
        $SdkPath = $defaultSdk
    } else {
        throw "Android SDK path not found. Set ANDROID_HOME / ANDROID_SDK_ROOT or pass -SdkPath."
    }
}

$bt = Join-Path $SdkPath "build-tools\$BuildToolsVersion"
$androidJar = Join-Path $SdkPath "platforms\$PlatformVersion\android.jar"
if (-not (Test-Path $bt)) { throw "Build tools not found: $bt" }
if (-not (Test-Path $androidJar)) { throw "Android platform jar not found: $androidJar" }

$aapt2 = Join-Path $bt "aapt2.exe"
$d8 = Join-Path $bt "d8.bat"
$zipalign = Join-Path $bt "zipalign.exe"
$apksigner = Join-Path $bt "apksigner.bat"
$javac = Join-Path $JdkPath "bin\javac.exe"
$jar = Join-Path $JdkPath "bin\jar.exe"
$keytool = Join-Path $JdkPath "bin\keytool.exe"

$env:JAVA_HOME = $JdkPath
$env:PATH = "$(Join-Path $JdkPath 'bin');$env:PATH"

# Load signing config from local keystore.properties (gitignored) if present
$propsFile = Join-Path $proj "keystore.properties"
if (Test-Path $propsFile) {
    $props = @{}
    Get-Content $propsFile | ForEach-Object {
        if ($_ -match '^\s*([^#=\s]+)\s*=\s*(.*)\s*$') {
            $props[$matches[1]] = $matches[2].Trim()
        }
    }
    if (-not $KeystorePath -and $props["storeFile"]) { $KeystorePath = $props["storeFile"] }
    if (-not $KeyAlias -and $props["keyAlias"]) { $KeyAlias = $props["keyAlias"] }
    if (-not $KeystorePassword -and $props["storePassword"]) { $KeystorePassword = $props["storePassword"] }
    if (-not $KeyPassword -and $props["keyPassword"]) { $KeyPassword = $props["keyPassword"] }
}

if ([string]::IsNullOrWhiteSpace($KeystorePath)) {
    $KeystorePath = Join-Path $proj "neon-banana.keystore"
} elseif (-not [System.IO.Path]::IsPathRooted($KeystorePath)) {
    $KeystorePath = Join-Path $proj $KeystorePath
}
if ([string]::IsNullOrWhiteSpace($KeyAlias)) { $KeyAlias = "neonbanana" }

$build = Join-Path $proj "build"
if (Test-Path $build) { Remove-Item $build -Recurse -Force }
New-Item -ItemType Directory -Force -Path "$build\compiled_res","$build\gen","$build\classes","$build\dex","$build\out" | Out-Null

Write-Host "[1/6] Compiling resources with aapt2..."
& $aapt2 compile --dir "$proj\res" -o "$build\compiled_res\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Host "[2/6] Linking resources and assets with aapt2..."
& $aapt2 link -I $androidJar `
    --manifest "$proj\AndroidManifest.xml" `
    -A "$proj\assets" `
    --java "$build\gen" `
    --auto-add-overlay `
    -o "$build\unsigned.apk" `
    "$build\compiled_res\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Host "[3/6] Compiling Java sources with javac..."
$javaFiles = @(Get-ChildItem "$proj\src","$build\gen" -Recurse -Filter "*.java" | Select-Object -ExpandProperty FullName)
& $javac -encoding UTF-8 -source 11 -target 11 -classpath $androidJar -d "$build\classes" $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Host "[4/6] Converting bytecode to DEX with d8..."
$classFiles = @(Get-ChildItem "$build\classes" -Recurse -Filter "*.class" | Select-Object -ExpandProperty FullName)
& $d8 --min-api 26 --lib $androidJar --output "$build\dex" $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Host "[5/6] Packaging classes.dex and aligning APK..."
Copy-Item "$build\unsigned.apk" "$build\with_dex.apk"
Push-Location "$build\dex"
& $jar uf "$build\with_dex.apk" classes.dex
Pop-Location
if ($LASTEXITCODE -ne 0) { throw "jar uf failed" }

& $zipalign -f -p 4 "$build\with_dex.apk" "$build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

Write-Host "[6/6] Signing APK with apksigner..."
if ([string]::IsNullOrWhiteSpace($KeystorePassword)) {
    $secPass = Read-Host "Enter keystore password" -AsSecureString
    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secPass)
    try { $KeystorePassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
}
if ([string]::IsNullOrWhiteSpace($KeyPassword)) { $KeyPassword = $KeystorePassword }

if (-not (Test-Path $KeystorePath)) {
    & $keytool -genkeypair -v -keystore $KeystorePath `
        -alias $KeyAlias -keyalg RSA -keysize 2048 -validity 10000 `
        -storepass $KeystorePassword -keypass $KeyPassword `
        -dname "CN=NeonBanana, OU=Game, O=NeonBanana, C=RU"
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

$finalApk = if ([System.IO.Path]::IsPathRooted($OutputApk)) { $OutputApk } else { Join-Path $proj $OutputApk }
if (Test-Path $finalApk) { Remove-Item $finalApk -Force }
& $apksigner sign --ks $KeystorePath --ks-key-alias $KeyAlias `
    --ks-pass "pass:$KeystorePassword" --key-pass "pass:$KeyPassword" `
    --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true `
    --out $finalApk "$build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

Write-Host "Verifying APK signature..."
& $apksigner verify --verbose $finalApk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

$info = Get-Item $finalApk
Write-Host "SUCCESS! APK built: $($info.FullName) ($($info.Length) bytes)"
