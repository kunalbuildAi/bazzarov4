"""Resize only the already released product primary photos, preserving full framing.
Original files, disclosed image provenance, and product identities are unchanged.
Run from repository root with Pillow installed. Generated files are committed.
"""
import hashlib
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
registry = json.loads((root / "lib/data/releasedProductPhotos.json").read_text())
output = root / "public/images/card-thumbnails"
output.mkdir(exist_ok=True)
manifest = {}
for slug, photo in sorted(registry.items()):
    primary = photo["primary"]
    source = root / ("public" + primary)
    original = source.read_bytes()
    with Image.open(source) as image:
        # No cropping, retouching, watermark removal, or product substitutions.
        # These are strictly size variants of the exact released primary.
        if image.getexif().get(274, 1) != 1:
            raise ValueError(f"Unexpected EXIF orientation: {slug}")
        width, height = image.size
        variants = []
        for target in (480, 768):
            if target >= width:
                continue
            target_height = round(height * target / width)
            path = output / f"{slug}-{target}.webp"
            image.resize((target, target_height), Image.Resampling.LANCZOS).save(
                path, "WEBP", quality=86, method=6, icc_profile=image.info.get("icc_profile")
            )
            if path.stat().st_size >= len(original):
                path.unlink()
                continue
            variants.append({"src": f"/images/card-thumbnails/{path.name}", "width": target,
                             "height": target_height, "bytes": path.stat().st_size,
                             "sha256": hashlib.sha256(path.read_bytes()).hexdigest()})
        manifest[primary] = {"width": width, "height": height,
                             "sourceSha256": hashlib.sha256(original).hexdigest(),
                             "sourceBytes": len(original), "variants": variants}
(root / "lib/data/cardThumbnailManifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
print(f"{len(manifest)} released primary photos, {sum(len(p['variants']) for p in manifest.values())} smaller variants")
