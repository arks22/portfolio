from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

width, height = 768, 432
img = Image.new("RGB", (width, height), "#f8fafc")
draw = ImageDraw.Draw(img)

# subtle gradient overlay
for y in range(height):
    ratio = y / height
    gray = int(0xf8 + (0xe2 - 0xf8) * ratio)
    draw.line([(0, y), (width, y)], fill=(gray, gray, gray))

try:
    font_title = ImageFont.truetype("Arial.ttf", 48)
    font_sub = ImageFont.truetype("Arial.ttf", 24)
except OSError:
    font_title = ImageFont.load_default()
    font_sub = ImageFont.load_default()

text_title = "In-house Project"
text_sub = "Placeholder Image"

text_width, text_height = draw.textsize(text_title, font=font_title)
sub_width, sub_height = draw.textsize(text_sub, font=font_sub)

draw.text(((width - text_width) / 2, height / 2 - text_height), text_title, fill="#0f172a", font=font_title)
draw.text(((width - sub_width) / 2, height / 2 + 30), text_sub, fill="#334155", font=font_sub)

output_path = Path("public/projects/company.png")
output_path.parent.mkdir(parents=True, exist_ok=True)
img.save(output_path, "PNG")
print(f"Created {output_path}")
