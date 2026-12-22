#!/usr/bin/env python3
"""
Generates a transparent PNG of the Shree Beauty Salon logo mark.

The logo depicts a woman's face (partial frontal/3/4 view) with three thick
black hair strands sweeping from upper-left downward, strong arched eyebrows,
almond eyes with lashes, a subtle nose, and bright red lips.

Output: public/images/logo/shree-logo-transparent.png  (240 × 260 px, RGBA)

Run from the project root:
    python3 scripts/generate-logo-png.py
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

W, H = 240, 260
out = Path("public/images/logo/shree-logo-transparent.png")
out.parent.mkdir(parents=True, exist_ok=True)

img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

BLACK  = (20,  20,  20, 255)
DKBLK  = (10,  10,  10, 255)
SKIN   = (242, 208, 188, 255)
SKLT   = (247, 222, 206, 255)
WHITE  = (255, 255, 255, 255)
IRIS   = (42,  26,  14, 255)
PUPIL  = (12,   8,   6, 255)
RED    = (200,  16,  34, 255)
REDDK  = (160,   8,  20, 255)
REDLT  = (230,  60,  80, 255)
BROW   = (18,  18,  18, 255)
SHAD   = (180, 120,  90, 100)

# ── HAIR STRAND 1 (far left, widest) ─────────────────────────────────────────
draw.polygon([
    (8,0),(0,80),(0,150),(12,190),(20,220),(24,260),
    (52,260),(46,220),(36,180),(28,140),(26,90),(36,40),(56,6),
], fill=BLACK)

# ── HAIR STRAND 2 (middle) ────────────────────────────────────────────────────
draw.polygon([
    (68,0),(62,50),(60,100),(70,140),(82,178),(86,220),(86,260),
    (106,260),(104,218),(98,174),(86,132),(76,90),(78,46),(92,8),
], fill=(26,26,26,255))

# ── HAIR STRAND 3 (closest to face) ─────────────────────────────────────────
draw.polygon([
    (100,0),(96,44),(96,88),(104,126),(112,162),(114,204),(114,260),
    (124,260),(122,200),(116,158),(110,114),(108,70),(116,26),(122,0),
], fill=(30,30,30,255))

# ── FACE BASE ────────────────────────────────────────────────────────────────
draw.ellipse([110, 12, 210, 200], fill=SKIN)
# Lighter centre
draw.ellipse([116, 20, 202, 190], fill=SKLT)

# ── CROWN HAIR (sweeps across top of head) ───────────────────────────────────
draw.polygon([
    (0,0),(240,0),(240,12),
    (200,10),(170,14),(148,22),(130,32),(118,42),(112,34),
    (100,22),(80,12),(50,4),(20,0),
], fill=BLACK)

# Hair at forehead right — locks over forehead
draw.ellipse([112, 8, 164, 56], fill=BLACK)
draw.ellipse([116, 14, 158, 50], fill=SKLT)  # cut out face from hair

# Hair strand framing face right edge
draw.polygon([
    (108,44),(110,80),(112,120),(114,160),(116,200),(116,260),
    (108,260),(106,200),(104,158),(104,116),(106,76),(106,40),
], fill=(24,24,24,255))

# ── EYEBROWS ─────────────────────────────────────────────────────────────────
# Left brow — thick arch
for dy in range(-3, 3):
    draw.arc([116, 60+dy, 170, 82+dy], start=200, end=340, fill=BROW, width=4)
# Fill brow solid
draw.polygon([
    (118,70),(124,64),(136,62),(150,62),(164,66),(166,72),
    (160,70),(146,67),(132,67),(120,70),
], fill=BROW)

# Right brow — partial
draw.polygon([
    (172,64),(180,60),(196,60),(206,64),(200,66),(184,66),
], fill=BROW)

# ── EYES ──────────────────────────────────────────────────────────────────────
# Left eye whites
draw.ellipse([120, 78, 170, 100], fill=WHITE)

# Left eye iris
draw.ellipse([134, 76, 162, 102], fill=IRIS)
draw.ellipse([140, 80, 158, 98],  fill=PUPIL)
# Highlight
draw.ellipse([152, 80, 160, 86], fill=WHITE)

# Left upper lash line (thick)
for t in range(5):
    draw.arc([120, 74+t, 170, 104+t], start=200, end=340, fill=BLACK, width=3)
# Left lower lash line
draw.arc([122, 82, 168, 104], start=20, end=160, fill=DKBLK, width=2)

# Left lashes
lash_points = [(122,80),(126,78),(130,77),(136,76),(142,76),(148,76),(156,78),(162,80),(166,82)]
for i, (lx, ly) in enumerate(lash_points):
    draw.line([(lx, ly), (lx-4+i, ly-7)], fill=BLACK, width=2)

# Right eye (partial)
draw.ellipse([174, 78, 214, 100], fill=WHITE)
draw.ellipse([186, 78, 210, 100], fill=IRIS)
draw.ellipse([192, 82, 206, 96],  fill=PUPIL)
draw.ellipse([202, 80, 210, 86],  fill=WHITE)
for t in range(4):
    draw.arc([174, 74+t, 214, 102+t], start=200, end=340, fill=BLACK, width=3)

# ── NOSE ──────────────────────────────────────────────────────────────────────
# Bridge
draw.line([(150, 102),(146, 118),(138, 130),(132, 138)], fill=(190,130,100,120), width=2)
# Nostril left
draw.arc([124, 132, 140, 148], start=90, end=270, fill=(190,130,100,160), width=2)
# Nostril right
draw.arc([142, 134, 156, 148], start=270, end=90, fill=(190,130,100,120), width=2)

# ── LIPS ──────────────────────────────────────────────────────────────────────
# Upper lip
draw.polygon([
    (126,158),(130,150),(136,148),(140,150),(144,148),(150,150),(156,158),
    (150,154),(144,152),(140,154),(136,152),(130,154),
], fill=RED)

# Lower lip
draw.polygon([
    (126,158),(124,166),(126,174),(132,180),(140,182),(148,180),(154,174),(156,166),(156,158),
    (150,162),(144,165),(140,166),(136,165),(130,162),
], fill=RED)

# Lip shine
draw.ellipse([130, 165, 152, 177], fill=REDLT)
draw.ellipse([134, 167, 148, 174], fill=(240,100,100,80))

# Lip line
draw.line([(126,158),(132,160),(138,161),(140,161),(148,160),(156,158)], fill=REDDK, width=1)

# ── CHIN / JAW shadow ────────────────────────────────────────────────────────
draw.arc([116, 174, 170, 212], start=20, end=160, fill=SHAD, width=2)

# ── EAR (subtle) ─────────────────────────────────────────────────────────────
draw.arc([196, 100, 214, 128], start=270, end=90, fill=SHAD, width=3)

# Apply very slight anti-alias blur on the whole image
img = img.filter(ImageFilter.SMOOTH_MORE)

img.save(out, "PNG")
print(f"Logo saved → {out}  ({W}×{H})")
