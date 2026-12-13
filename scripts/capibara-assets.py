#!/usr/bin/env python3
from pathlib import Path
import shutil
root=Path(__file__).resolve().parents[1]
src=root/'src/assets'; target=root/'public/src/assets'
for file in src.rglob('*'):
    if file.is_file():
        dest=target/file.relative_to(src);dest.parent.mkdir(parents=True,exist_ok=True)
        if not dest.exists(): shutil.copy2(file,dest)
# Preserve known old build URLs already stored in Supabase, without replacing existing files.
for file in (root/'dist/assets').glob('*'):
    if file.is_file() and file.suffix.lower() in ('.png','.jpg','.jpeg','.svg','.webp','.gif','.avif'):
        dest=root/'public/assets'/file.name;dest.parent.mkdir(parents=True,exist_ok=True)
        if not dest.exists(): shutil.copy2(file,dest)
print('Alias de imágenes locales preservados. No se reescribe el JSON remoto.')
