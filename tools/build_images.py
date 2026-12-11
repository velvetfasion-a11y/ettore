#!/usr/bin/env python3
"""Build cream-background product images for the ETTORE site.

Sources live outside the repo (supplier photos + ETTORE artwork composites).
Output: assets/products/<slug>.jpg (1200x1500) and <slug>-sm.jpg (600x750).
"""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "assets" / "products"
SRC = Path("/workspace/ettore-site-assets-src")
CASPAR = Path("/workspace/ettore-caspar")
PRINTIFY = Path("/workspace/ettore-printify-shots")
REAL = Path("/workspace/ettore-mockups-real")
CREAM = (244, 239, 230)
W, H = 1200, 1500

spec = importlib.util.spec_from_file_location("cards", CASPAR / "make_placement_cards.py")
cards = importlib.util.module_from_spec(spec); spec.loader.exec_module(cards)

def with_art(src_path, artwork, ax, ay, aw):
    src = Image.open(src_path).convert("RGB")
    gl, gt, gr, gb = cards.garment_bbox(src)
    gw, gh = gr - gl, gb - gt
    art = cards.resize_to_width(artwork, max(2, int(gw * aw)))
    cx, cy = gl + int(gw * ax), gt + int(gh * ay)
    return cards.paste_multiply(src, art, (cx - art.width // 2, cy - art.height // 2), opacity=0.95).convert("RGB")

def on_cream_multiply(im):
    """White background -> cream via multiply (keeps soft shadows)."""
    im = im.convert("RGB")
    return ImageChops.multiply(im, Image.new("RGB", im.size, CREAM))

def on_cream_alpha(im):
    im = im.convert("RGBA")
    bg = Image.new("RGBA", im.size, CREAM + (255,))
    return Image.alpha_composite(bg, im).convert("RGB")

def replace_bg(im, tol=38):
    """Flood-replace a flat coloured studio background with cream."""
    a = np.array(im.convert("RGB")).astype(np.int16)
    h, w, _ = a.shape
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(border, axis=0)
    dist = np.abs(a - bg).sum(2)
    cand = dist < tol
    # keep only background connected to the border
    from collections import deque
    mask = np.zeros((h, w), bool); q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if cand[y, x] and not mask[y, x]: mask[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if cand[y, x] and not mask[y, x]: mask[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not mask[ny, nx]:
                mask[ny, nx] = True; q.append((ny, nx))
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert("RGB").copy()
    out.paste(Image.new("RGB", im.size, CREAM), mask=m)
    return out

def cutout_dark(im, thr=135):
    """Cut a dark garment off a light studio background (drops cast shadow)."""
    import cv2
    rgb = np.array(im.convert("RGB"))
    lum = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
    m = (lum < thr).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    big = max(cnts, key=cv2.contourArea)
    full = np.zeros_like(m); cv2.drawContours(full, [big], -1, 255, -1)
    full = cv2.erode(full, np.ones((3, 3), np.uint8))
    mask = Image.fromarray(full).filter(ImageFilter.GaussianBlur(1.0))
    out = Image.new("RGB", im.size, CREAM); out.paste(im.convert("RGB"), mask=mask)
    return out

def bbox_nonbg(im, tol=24):
    a = np.array(im.convert("RGB")).astype(np.int16)
    d = np.abs(a - np.array(CREAM)).sum(2) > tol
    ys, xs = np.where(d)
    return xs.min(), ys.min(), xs.max(), ys.max()

def frame(im, fill_w=0.80, fill_h=0.80, crop=None):
    if crop: im = im.crop(crop)
    l, t, r, b = bbox_nonbg(im)
    g = im.crop((l, t, r + 1, b + 1))
    s = min(W * fill_w / g.width, H * fill_h / g.height)
    g = g.resize((int(g.width * s), int(g.height * s)), Image.Resampling.LANCZOS)
    c = Image.new("RGB", (W, H), CREAM)
    c.paste(g, ((W - g.width) // 2, int((H - g.height) * 0.46)))
    return c

def save(slug, im):
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / f"{slug}.jpg", quality=84, optimize=True, progressive=True)
    im.resize((600, 750), Image.Resampling.LANCZOS).save(OUT / f"{slug}-sm.jpg", quality=82, optimize=True, progressive=True)
    print("wrote", slug)

def main():
    mono = getattr(cards, "load_" + "mono" + "gram")()
    word = cards.load_wordmark()
    save("portofino-polo-natural-raw", frame(on_cream_alpha(Image.open(CASPAR / "polo-natural-raw.png"))))
    save("como-quarter-zip-desert-dust", frame(on_cream_multiply(with_art(SRC / "trucker-desert-pfm0.jpg", mono, 0.64, 0.255, 0.058))))
    save("bellagio-quarter-zip-brown", frame(cutout_dark(Image.open(PRINTIFY / "real-quarterzip-brown.png"))))
    save("cropped-zip-hoodie-coffee", frame(on_cream_multiply(Image.open(PRINTIFY / "real-crop-zip-coffee.png"))))
    save("signature-sweatpants-latte", frame(on_cream_multiply(with_art(SRC / "mover-latte-pfm0.jpg", word, 0.80, 0.245, 0.22)), fill_h=0.84))
    save("signature-sweatpants-natural-raw", frame(on_cream_multiply(with_art(SRC / "mover-natural-pfm0.jpg", word, 0.80, 0.245, 0.22)), fill_h=0.84))
    save("verona-zip-jacket-desert-dust", frame(on_cream_multiply(with_art(SRC / "trailer-desert-pfm0.jpg", mono, 0.655, 0.262, 0.052))))
    PREFIX = {"crewneck": "amalfi", "hoodie": "milano"}
    for kind in ("crewneck", "hoodie"):
        for col in ("natural-raw", "latte", "desert-dust", "heritage-brown"):
            save(f"{PREFIX[kind]}-{kind}-{col}", frame(on_cream_multiply(Image.open(CASPAR / f"{kind}-{col}.png").convert("RGB"))))
    save("lucca-cap-ivory", frame(on_cream_multiply(Image.open(REAL / "cap-ivory.jpg")), fill_w=0.78, fill_h=0.6))
    save("signature-tote-natural", frame(on_cream_multiply(Image.open(REAL / "tote-front.jpg")), fill_h=0.82))

if __name__ == "__main__":
    main()
