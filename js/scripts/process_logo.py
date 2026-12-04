# Process the Phantoms logo: jpg (black bg) -> png with near-black turned transparent
from PIL import Image

SRC = "upload/pasted_image_1796401969897.jpg"
OUT = "public/logo.png"

im = Image.open(SRC).convert("RGBA")
w, h = im.size
px = im.load()

for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        m = max(r, g, b)
        if m <= 10:
            px[x, y] = (r, g, b, 0)
        elif m < 34:
            # soften the anti-aliased fringe
            px[x, y] = (r, g, b, int((m - 10) * 255 / 24))

im.save(OUT)

# favicon: centered square crop at 256px
side = min(w, h)
im2 = Image.open(SRC).convert("RGBA")
px2 = im2.load()
side2 = min(w, h)
left, top = (w - side2) // 2, (h - side2) // 2
sq = im2.crop((left, top, left + side2, top + side2))
sp = sq.load()
for y in range(side2):
    for x in range(side2):
        r, g, b, a = sp[x, y]
        m = max(r, g, b)
        if m <= 10:
            sp[x, y] = (r, g, b, 0)
        elif m < 34:
            sp[x, y] = (r, g, b, int((m - 10) * 255 / 24))
sq = sq.resize((256, 256), Image.LANCZOS)
sq.save("public/icon.png")
print("done", im.size)
