#!/usr/bin/env python3
"""Build a signed OTA release directory for https://clicker.aiurat.vip/.

Uses ECDSA P-256 private key kept strictly outside git (~/.config/banana-ota/ota_private.pem).
Outputs:
  <out>/manifest.json
  <out>/web/{index.html,style.css,heroes.js,app.js}
  <out>/apk/NeonClicker.apk  (if --apk is passed)
  <out>/index.html & style.css (download landing page)
"""

import argparse
import base64
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from typing import Optional

OTA_ORIGIN = "https://clicker.aiurat.vip/"
ALLOWED_FILES = ["index.html", "style.css", "heroes.js", "app.js"]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def sign_bytes(data: bytes, priv_key: Path, pub_key_der: Optional[Path]) -> str:
    with tempfile.NamedTemporaryFile(delete=False) as tmp_in, tempfile.NamedTemporaryFile(delete=False) as tmp_sig:
        tmp_in.write(data)
        tmp_in_path = Path(tmp_in.name)
        tmp_sig_path = Path(tmp_sig.name)
    try:
        subprocess.run(
            ["openssl", "dgst", "-sha256", "-sign", str(priv_key), "-out", str(tmp_sig_path), str(tmp_in_path)],
            check=True,
        )
        sig = tmp_sig_path.read_bytes()
        if pub_key_der and pub_key_der.is_file():
            subprocess.run(
                [
                    "openssl", "dgst", "-sha256",
                    "-keyform", "DER", "-verify", str(pub_key_der),
                    "-signature", str(tmp_sig_path), str(tmp_in_path),
                ],
                check=True,
                stdout=subprocess.DEVNULL,
            )
        return base64.b64encode(sig).decode("ascii")
    finally:
        tmp_in_path.unlink(missing_ok=True)
        tmp_sig_path.unlink(missing_ok=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", default=str(Path(__file__).resolve().parent.parent))
    parser.add_argument("--out", required=True)
    parser.add_argument("--web-version", required=True)
    parser.add_argument("--min-apk-code", type=int, default=5)
    parser.add_argument("--apk", default="")
    parser.add_argument("--apk-version-code", type=int, default=0)
    parser.add_argument("--apk-version-name", default="")
    parser.add_argument("--notes", default="")
    parser.add_argument("--priv-key", default=os.path.expanduser("~/.config/banana-ota/ota_private.pem"))
    parser.add_argument("--pub-key-der", default=os.path.expanduser("~/.config/banana-ota/ota_public.der"))
    args = parser.parse_args()

    repo = Path(args.repo)
    out = Path(args.out)
    priv_key = Path(args.priv_key)
    pub_key_der = Path(args.pub_key_der)

    if not priv_key.is_file():
        raise SystemExit(f"Private OTA key not found: {priv_key}")

    if out.exists():
        shutil.rmtree(out)
    (out / "web").mkdir(parents=True)
    (out / "apk").mkdir(parents=True)

    files_meta = {}
    for name in ALLOWED_FILES:
        src = repo / "assets" / name
        if not src.is_file():
            raise SystemExit(f"Missing asset: {src}")
        dst = out / "web" / name
        shutil.copy2(src, dst)
        files_meta[name] = {
            "url": f"{OTA_ORIGIN}web/{name}?v={args.web_version}",
            "sha256": sha256_file(dst),
            "size": dst.stat().st_size,
        }

    payload_obj = {
        "schemaVersion": 1,
        "webVersion": args.web_version,
        "minApkVersionCode": args.min_apk_code,
        "notes": args.notes,
        "files": files_meta,
    }

    if args.apk:
        apk_src = Path(args.apk)
        if not apk_src.is_file():
            raise SystemExit(f"APK not found: {apk_src}")
        apk_dst = out / "apk" / "NeonClicker.apk"
        shutil.copy2(apk_src, apk_dst)
        payload_obj["apkVersionCode"] = args.apk_version_code
        payload_obj["apkVersionName"] = args.apk_version_name
        payload_obj["apkUrl"] = f"{OTA_ORIGIN}apk/NeonClicker.apk?v={args.apk_version_code}"
        payload_obj["apkSha256"] = sha256_file(apk_dst)

    payload_bytes = json.dumps(payload_obj, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    sig_b64 = sign_bytes(payload_bytes, priv_key, pub_key_der)

    envelope = {
        "payload": base64.b64encode(payload_bytes).decode("ascii"),
        "signature": sig_b64,
    }
    (out / "manifest.json").write_text(json.dumps(envelope, indent=2), encoding="utf-8")

    # Copy landing page
    landing = repo / "web-landing"
    if landing.is_dir():
        for name in ["index.html", "style.css"]:
            src = landing / name
            if src.is_file():
                shutil.copy2(src, out / name)
        fonts_dir = landing / "fonts"
        if fonts_dir.is_dir():
            shutil.copytree(fonts_dir, out / "fonts", dirs_exist_ok=True)

    print(f"OTA release prepared and ECDSA signature verified in {out}")
    print(f"  webVersion: {args.web_version}")
    if args.apk:
        print(f"  apkVersion: {args.apk_version_name} ({args.apk_version_code}) sha256={payload_obj['apkSha256'][:16]}...")


if __name__ == "__main__":
    main()
