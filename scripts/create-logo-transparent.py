#!/usr/bin/env python3
"""
Removes the pink gradient background from the Shree Beauty Salon logo.

Usage:
    python3 scripts/create-logo-transparent.py <input.webp> <output.png>

The script replaces every pixel whose hue is in the pink/magenta range
(and is not part of the black artwork or red lips) with full transparency.

Place the original logo at public/images/shree-logo.webp then run:
    python3 scripts/create-logo-transparent.py \
        public/images/shree-logo.webp \
        public/images/logo/shree-logo-transparent.png
"""

import sys
from pathlib import Path
from PIL import Image
import colorsys

def remove_pink_background(src: Path, dst: Path, *, debug: bool = False) -> None:
    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    width, height = img.size

    removed = 0
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]

            # Normalise to 0-1
            rn, gn, bn = r / 255, g / 255, b / 255
            h, s, v = colorsys.rgb_to_hsv(rn, gn, bn)

            # Hue in degrees (0-360)
            hd = h * 360

            # Keep black/very dark pixels (the hair and line art)
            if v < 0.25:
                continue  # keep

            # Keep dark-red / crimson (the lips: hue 340-360 or 0-15, saturation high, medium value)
            if (hd > 335 or hd < 20) and s > 0.55 and 0.35 < v < 0.85:
                continue  # keep

            # Keep near-neutral skin tones
            # Skin: low saturation OR hue in orange-peach range with low-mid sat
            if s < 0.30 and v > 0.60:
                continue  # keep (near white/grey/skin)
            if 10 < hd < 40 and s < 0.50 and v > 0.50:
                continue  # keep (peach/skin)
            if 0 < hd < 30 and s < 0.60 and v > 0.40:
                continue  # keep (warm skin)

            # Everything else in the pink/magenta range → transparent
            # Pink: hue 290-360 / 0-15 with medium-high saturation and brightness
            is_pink = (
                (hd > 290 or hd < 20) and s > 0.25 and v > 0.45
            )
            # Also catch the lighter pink blush (#f8c0d0 style)
            is_light_pink = (
                (hd > 310 or hd < 15) and s > 0.15 and v > 0.75
            )
            # Gradient edge — saturated magenta
            is_magenta = (
                270 < hd < 320 and s > 0.35 and v > 0.40
            )

            if is_pink or is_light_pink or is_magenta:
                pixels[x, y] = (r, g, b, 0)  # fully transparent
                removed += 1

    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, "PNG")
    if debug or True:
        print(f"Done — {removed:,} pixels made transparent → {dst}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        src = Path("public/images/shree-logo.webp")
        dst = Path("public/images/logo/shree-logo-transparent.png")
    else:
        src = Path(sys.argv[1])
        dst = Path(sys.argv[2])

    if not src.exists():
        print(f"Source not found: {src}")
        print("Place the original logo at that path and re-run.")
        sys.exit(1)

    remove_pink_background(src, dst)
