#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real neighborhood-map UI: deep navy background, blue
accent #4da3ff, the neighborhood x material coverage grid as hero,
stat cards and gap pills. Deterministic: fixed fictional demo values.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (6, 13, 24)
PANEL = (13, 30, 52)
LINE = (29, 61, 95)
BLUE = (77, 163, 255)
BLUE2 = (37, 99, 235)
TEXT = (227, 240, 255)
MUTED = (147, 180, 212)
YELLOW = (250, 204, 21)
AMBER = (251, 191, 36)

MATERIALS = ["Paper", "Plastic", "Glass", "Metal", "Electron.", "Batteries", "Oil", "Organic"]
# (neighborhood, coverage %, counts per material) — same values as the demo,
# in the demo's best-first order.
ROWS = [
    ("Centro", 87.5, [2, 2, 2, 1, 1, 1, 0, 1]),
    ("Jardim Azul", 75, [2, 2, 1, 1, 0, 1, 1, 0]),
    ("Campo Limpo", 62.5, [2, 1, 0, 0, 1, 1, 0, 1]),
    ("Vila Nova", 62.5, [1, 1, 1, 1, 1, 0, 0, 0]),
    ("Porto Velho", 50, [0, 0, 0, 1, 1, 1, 1, 0]),
    ("Alto da Serra", 25, [0, 1, 1, 0, 0, 0, 0, 0]),
]
GAPS = ["Centro · Oil", "Jardim Azul · Electronics", "Porto Velho · Paper",
        "Alto da Serra · Metal", "Vila Nova · Batteries"]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, sweep=-1, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -260, w + 160, 300], fill=(18, 50, 92, 90))
    d.ellipse([-260, 300, 320, 760], fill=(11, 34, 66, 80))
    # map pin mark
    d.pieslice([52, 36, 112, 96], 0, 360, fill=(77, 163, 255, 46), outline=BLUE, width=3)
    d.polygon([(64, 84), (100, 84), (82, 126)], fill=(77, 163, 255, 46), outline=BLUE)
    d.ellipse([72, 56, 92, 76], outline=TEXT, width=3)
    if pulse:
        r = 34 + pulse * 7
        d.ellipse([82 - r, 66 - r, 82 + r, 66 + r], outline=(77, 163, 255, 120), width=3)
    d.text((132, 42), "ARA 1057 · Recycling Atlas", font=font(40, True), fill=TEXT)
    d.text((134, 92), "Neighborhood map of recycling drop-off points: coverage, gaps, overloaded points",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=BLUE)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(4, 24, 46))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats
    stats = [("60.4%", "Overall coverage"), ("10", "Drop-off points"),
             ("6", "Neighborhoods"), ("19", "Material gaps"), ("74.4%", "Capacity in use")]
    sw = (w - 96 - 4 * 16) // 5
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 232], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 160), v, font=font(36, True), fill=BLUE)
        d.text((x + 20, 204), k, font=font(15), fill=MUTED)
    # hero: coverage grid
    gx, gy, gw = 48, 256, w - 96
    rounded(d, [gx, gy, gx + gw, gy + 392], 22, fill=PANEL, outline=LINE, width=2)
    d.text((gx + 22, gy + 16), "Coverage grid — neighborhoods x materials",
           font=font(20, True), fill=TEXT)
    label_w = 196
    cell_w = (gw - 44 - label_w - 7 * 8) // 8
    cell_h = 44
    top = gy + 58
    for j, m in enumerate(MATERIALS):
        cx = gx + 22 + label_w + j * (cell_w + 8)
        tw = d.textlength(m, font=font(14, True))
        d.text((cx + (cell_w - tw) / 2, top), m, font=font(14, True),
               fill=BLUE if j == sweep else MUTED)
    for i, (name, cov, counts) in enumerate(ROWS):
        ry = top + 30 + i * (cell_h + 8)
        d.text((gx + 22, ry + 4), name, font=font(17, True), fill=TEXT)
        d.text((gx + 22, ry + 26), f"{cov:g}%", font=font(14), fill=MUTED)
        for j, n in enumerate(counts):
            cx = gx + 22 + label_w + j * (cell_w + 8)
            if n > 0:
                fill = BLUE if j == sweep else BLUE2
                rounded(d, [cx, ry, cx + cell_w, ry + cell_h], 12, fill=fill)
                tw = d.textlength(str(n), font=font(19, True))
                d.text((cx + (cell_w - tw) / 2, ry + 10), str(n), font=font(19, True), fill=TEXT)
            else:
                rounded(d, [cx, ry, cx + cell_w, ry + cell_h], 12,
                        fill=(6, 13, 24), outline=(91, 125, 158), width=2)
                tw = d.textlength("·", font=font(19, True))
                d.text((cx + (cell_w - tw) / 2, ry + 8), "·", font=font(19, True), fill=(91, 125, 158))
    # gap pills
    y = 668
    x = 48
    for label in GAPS:
        tw = int(d.textlength(label, font=font(15, True))) + 34
        if x + tw > w - 48:
            break
        rounded(d, [x, y, x + tw, y + 42], 21, fill=PANEL, outline=(107, 90, 30), width=2)
        d.text((x + 17, y + 11), label, font=font(15, True), fill=YELLOW)
        x += tw + 12
    d.text((48, 730), "Local only · 127.0.0.1:10570 · fictional demo city · check official municipal drop-off points",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: material column sweep + pin pulse
        frames.append(draw_frame(sweep=i % 8, pulse=i % 3)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
