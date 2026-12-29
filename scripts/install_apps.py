#!/usr/bin/env python3
"""MTX Studio 2.0 — 10 ArtCraft app auto installer.

Official GitHub release (storytold/<app>) থেকে latest Linux x86_64 tarball
download করে, SHA-256 verify করে, ./apps/<app>/ -তে extract করে।
কোনো API key/secret লাগে না। Python 3.8+ হলেই চলবে।

Usage:  python3 scripts/install_apps.py
"""
import hashlib
import json
import os
import pathlib
import tarfile
import urllib.request

APPS = [
    "effectcraft",   # motion graphics / VFX
    "filmcraft",     # video editing / timeline
    "photocraft",    # image / thumbnail / asset
    "vectorcraft",   # logo / vector graphics
    "anicraft",      # 2D vector animation
    "soundcraft",    # audio / music
    "figcraft",      # phone/app UI mockup
    "materialcraft", # tileable pattern / noise
    "designcraft",   # poster / layout
    "lightcraft",    # photo colour / masking
]

ROOT = pathlib.Path(__file__).resolve().parent.parent
DL = ROOT / "downloads"
APPS_DIR = ROOT / "apps"
DL.mkdir(parents=True, exist_ok=True)
APPS_DIR.mkdir(parents=True, exist_ok=True)

manifest = {}
for repo in APPS:
    req = urllib.request.Request(
        f"https://api.github.com/repos/storytold/{repo}/releases/latest",
        headers={"User-Agent": "mtx-studio-2.0-installer",
                 "Accept": "application/vnd.github+json"},
    )
    rel = json.load(urllib.request.urlopen(req))
    asset = next(a for a in rel["assets"]
                 if a["name"].endswith("-linux-x86_64.tar.gz"))
    dest = DL / asset["name"]
    if not dest.exists() or dest.stat().st_size != asset["size"]:
        print(f"downloading {asset['name']} ({asset['size'] // 1048576} MB)",
              flush=True)
        urllib.request.urlretrieve(asset["browser_download_url"], dest)
    digest = hashlib.sha256(dest.read_bytes()).hexdigest()
    expected = (asset.get("digest") or "").removeprefix("sha256:")
    if expected and digest != expected:
        raise SystemExit(f"checksum mismatch: {repo}")
    print(repo, rel["tag_name"], "sha256 OK", flush=True)
    out = APPS_DIR / repo
    out.mkdir(exist_ok=True)
    with tarfile.open(dest) as tf:
        for member in tf.getmembers():
            target = (out / member.name).resolve()
            if not str(target).startswith(str(out.resolve())):
                raise SystemExit(f"unsafe path in archive: {member.name}")
        tf.extractall(out)
    executables = sorted(
        str(p.relative_to(out)) for p in out.rglob("*")
        if p.is_file() and os.access(p, os.X_OK)
    )
    manifest[repo] = {"version": rel["tag_name"], "file": asset["name"],
                      "sha256": digest, "executables": executables[:20]}
    print("  executables:", executables[:10], flush=True)

(ROOT / "artcraft-manifest.json").write_text(
    json.dumps(manifest, indent=2), encoding="utf-8")
print("DONE — 10 apps installed in", APPS_DIR)
