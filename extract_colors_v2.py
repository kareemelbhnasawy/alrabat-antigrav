import os
from PIL import Image
from collections import Counter
import colorsys

def get_distinct_colors(image_path, k=5):
    try:
        img = Image.open(image_path)
        img = img.resize((100, 100))
        pixels = list(img.getdata())
        
        distinct_colors = []
        for p in pixels:
            if not isinstance(p, tuple) or len(p) < 3: continue
            r, g, b = p[:3]
            
            # Filter out greyscale/white/black
            if r > 240 and g > 240 and b > 240: continue # White
            if r < 20 and g < 20 and b < 20: continue    # Black
            if abs(r - g) < 10 and abs(g - b) < 10: continue # Grey
            
            # Filter out the primary green we already found (approx #093d30)
            # R=9, G=61, B=48
            if abs(r - 9) < 20 and abs(g - 61) < 20 and abs(b - 48) < 20: continue
            
            distinct_colors.append((r, g, b))

        if not distinct_colors:
            return []
            
        return Counter(distinct_colors).most_common(k)
    except Exception as e:
        return []

image_dir = r"d:\KUL\alrabat-antigrav\pdf-images"
files = sorted([f for f in os.listdir(image_dir) if f.endswith('.jpg')])

print("Scanning for division colors (ignoring primary green)...")
for img_name in files:
    path = os.path.join(image_dir, img_name)
    colors = get_distinct_colors(path, k=3)
    if colors:
        print(f"\n--- {img_name} ---")
        for color, count in colors:
            hex_color = '#{:02x}{:02x}{:02x}'.format(color[0], color[1], color[2])
            print(f"Potential Accent: {hex_color} (RGB: {color}) - Count: {count}")
