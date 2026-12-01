"""Generate display-sized WebP variants; preserve sources for enlarged viewing.
Run with Python + Pillow from the repository root after adding images.
"""
from pathlib import Path
from PIL import Image, ImageOps
import json

root = Path(__file__).resolve().parents[1]
assets = root / 'assets'
manifest = {}
original_total = optimized_total = 0
for source in sorted(assets.rglob('*')):
    if not source.is_file() or source.suffix.lower() not in {'.webp', '.png', '.jpg', '.jpeg'}:
        continue
    if 'optimized' in source.parts or '-large.' in source.name or source.stat().st_size < 60000:
        continue
    with Image.open(source) as raw:
        image = ImageOps.exif_transpose(raw).convert('RGBA' if 'A' in raw.getbands() else 'RGB')
        relative = source.relative_to(assets)
        variants = []
        for width in sorted({min(image.width, width) for width in (480, 960, 1440)}):
            height = round(image.height * width / image.width)
            output = assets / 'optimized' / relative.parent / f'{relative.name}-{width}.webp'
            output.parent.mkdir(parents=True, exist_ok=True)
            if not output.exists() or output.stat().st_mtime < source.stat().st_mtime:
                image.resize((width, height), Image.Resampling.LANCZOS).save(output, 'WEBP', quality=68, method=6)
            variants.append({'src': output.relative_to(root).as_posix(), 'width': width, 'bytes': output.stat().st_size})
        manifest['assets/' + relative.as_posix()] = {'width': image.width, 'height': image.height, 'variants': variants}
        original_total += source.stat().st_size
        optimized_total += variants[0]['bytes']
(assets / 'image-variants.js').write_text('window.PR_IMAGE_VARIANTS = ' + json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'{len(manifest)} images: source {original_total:,} bytes; smallest variants {optimized_total:,} bytes ({(1-optimized_total/original_total)*100:.1f}% less)')
