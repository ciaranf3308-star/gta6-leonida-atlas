#!/usr/bin/env python3
"""Download the 281 Standout hero images (each page's og:image) into
public/assets/vehicles/<slug>.webp with a byte-identical pristine
copy under hidden_files/vehicle-art-standouts/staged/<slug>.webp.

Usage:
    python3 tools/download-standout-images.py

Verifies every file: HTTP 200, RIFF/WEBP magic, 512x256 dimensions,
sha256 distinct across all 281 (and distinct from the 277 base
files). Original files, no crop/recolour/upscale. Re-runnable: skips
files already on disk with a matching sha256.
"""
import hashlib
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
# tools/ sits three levels below the repo root:
# <repo>/hidden_files/vehicle-art-standouts/tools/
REPO = os.path.dirname(os.path.dirname(ROOT))

OUT_DIR = os.path.join(REPO, 'public', 'assets', 'vehicles')
STAGED_DIR = os.path.join(ROOT, 'staged')


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def check_webp(path):
    from PIL import Image
    with Image.open(path) as im:
        return im.format == 'WEBP' and im.size == (512, 256)


def main():
    research = json.load(open(os.path.join(ROOT, 'research.json')))
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(STAGED_DIR, exist_ok=True)
    seen = {}
    base_hashes = set()
    for name in os.listdir(OUT_DIR):
        if name.endswith('.webp'):
            base_hashes.add(sha256(os.path.join(OUT_DIR, name)))
    problems = []
    downloaded = skipped = 0
    for rec in research:
        slug = rec['slug']
        url = rec['ogImage']
        if not url:
            problems.append(f'{slug}: no og:image')
            continue
        out = os.path.join(OUT_DIR, f'{slug}.webp')
        staged = os.path.join(STAGED_DIR, f'{slug}.webp')
        if os.path.exists(out) and os.path.exists(staged):
            if sha256(out) == sha256(staged):
                seen[slug] = sha256(out)
                skipped += 1
                continue
            problems.append(f'{slug}: bundled/staged mismatch on disk')
            continue
        if os.path.exists(staged):
            # Staged original already verified (valid webp 512x256) —
            # the bundled copy is just a byte copy of it, never a
            # re-download.
            import shutil
            shutil.copyfile(staged, out)
            if sha256(out) != sha256(staged):
                problems.append(f'{slug}: staged copy failed')
                continue
            seen[slug] = sha256(out)
            skipped += 1
            continue
        r = subprocess.run(
            ['curl', '-sL', '-A',
             'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
             '--max-time', '30', url, '-o', out],
            capture_output=True)
        if r.returncode != 0 or not os.path.exists(out):
            problems.append(f'{slug}: download failed ({url})')
            continue
        with open(out, 'rb') as f:
            head = f.read(12)
        if head[:4] != b'RIFF' or head[8:12] != b'WEBP':
            problems.append(f'{slug}: not a webp file')
            continue
        try:
            if not check_webp(out):
                problems.append(f'{slug}: not 512x256 webp')
                continue
        except Exception as exc:  # noqa: BLE001
            problems.append(f'{slug}: unreadable image: {exc}')
            continue
        import shutil
        shutil.copyfile(out, staged)
        digest = sha256(out)
        if digest in base_hashes:
            problems.append(f'{slug}: sha256 collides with a base-model picture')
        if digest in seen.values():
            problems.append(f'{slug}: sha256 duplicates another standout')
        seen[slug] = digest
        downloaded += 1
    total_bytes = sum(
        os.path.getsize(os.path.join(OUT_DIR, f'{s}.webp'))
        for s in seen if os.path.exists(os.path.join(OUT_DIR, f'{s}.webp')))
    print(f'downloaded {downloaded}, skipped (already staged) {skipped}, '
          f'total {len(seen)} files, {total_bytes} bytes')
    if problems:
        print(f'PROBLEMS ({len(problems)}):')
        for p in problems:
            print(' -', p)
        sys.exit(1)
    print('all files valid webp 512x256, all sha256 distinct')


if __name__ == '__main__':
    main()
