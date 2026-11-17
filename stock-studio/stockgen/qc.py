"""Quality control + export to upload-ready JPEG (sRGB, >= 4 MP for Adobe Stock)."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageFilter

MIN_MP_ADOBE = 4_000_000
MAX_BYTES_ADOBE = 45 * 1024 * 1024
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp"}


def find_raw(raw_dir: Path, item_id: str) -> Path | None:
    for ext in IMAGE_EXTS:
        p = raw_dir / f"{item_id}{ext}"
        if p.exists():
            return p
    return None


def check_image(path: Path, min_pixels: int = MIN_MP_ADOBE) -> list[str]:
    """Return a list of human-readable problems (empty list = OK as-is)."""
    issues = []
    with Image.open(path) as im:
        w, h = im.size
        if w * h < min_pixels:
            issues.append(f"resolution {w}x{h} = {w*h/1e6:.1f}MP < {min_pixels/1e6:.0f}MP")
        if im.mode not in ("RGB",):
            issues.append(f"color mode {im.mode} (needs RGB)")
        if min(w, h) and max(w, h) / min(w, h) > 4:
            issues.append("extreme aspect ratio")
        # Nearly blank / flat images are a common rejection reason.
        extrema = im.convert("L").getextrema()
        if extrema[1] - extrema[0] < 20:
            issues.append("very low contrast / nearly blank image")
    return issues


def finalize(src: Path, dest: Path, min_pixels: int = MIN_MP_ADOBE, quality: int = 95) -> dict:
    """Convert to RGB JPEG, upscale (Lanczos + mild sharpen) to reach min_pixels if needed.

    Lanczos is acceptable for smooth abstract backgrounds/textures. For photoreal
    scenes use a dedicated AI upscaler (Real-ESRGAN, Topaz, Magnific) first and
    feed its output here — reviewers reject soft, interpolated detail.
    """
    with Image.open(src) as im:
        im = im.convert("RGB")
        w, h = im.size
        scale = 1.0
        if w * h < min_pixels:
            scale = (min_pixels / (w * h)) ** 0.5 * 1.02  # small margin above the floor
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
            im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
        dest.parent.mkdir(parents=True, exist_ok=True)
        q = quality
        while True:
            im.save(dest, "JPEG", quality=q, optimize=True, subsampling=0)
            if dest.stat().st_size <= MAX_BYTES_ADOBE or q <= 70:
                break
            q -= 5
        return {"width": im.size[0], "height": im.size[1], "upscale": round(scale, 3),
                "bytes": dest.stat().st_size, "jpeg_quality": q}
