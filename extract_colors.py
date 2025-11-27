import os
from PIL import Image
from collections import Counter

def get_dominant_color(image_path, k=5):
    try:
        img = Image.open(image_path)
        img = img.resize((150, 150))  # Resize for speed
        pixels = list(img.getdata())
        # Filter out white/black/grayish pixels to find actual colors
        filtered_pixels = [
            p for p in pixels 
            if isinstance(p, tuple) and len(p) >= 3 and 
            not (p[0] > 240 and p[1] > 240 and p[2] > 240) and # White
            not (p[0] < 15 and p[1] < 15 and p[2] < 15)        # Black
        ]
        if not filtered_pixels:
            return []
            
        counts = Counter(filtered_pixels)
        return counts.most_common(k)
    except Exception as e:
        print(f"Error processing {image_path}: {e}")
        return []

image_dir = r"d:\KUL\alrabat-antigrav\pdf-images"
# Analyze a subset of images that likely contain color palettes
target_images = [
    "Alrabat Brand Identity & Guidelines-images-12.jpg",
    "Alrabat Brand Identity & Guidelines-images-13.jpg",
    "Alrabat Brand Identity & Guidelines-images-14.jpg",
    "Alrabat Brand Identity & Guidelines-images-15.jpg",
    "Alrabat Brand Identity & Guidelines-images-16.jpg",
    "Alrabat Brand Identity & Guidelines-images-17.jpg"
]

print("Extracting colors...")
for img_name in target_images:
    path = os.path.join(image_dir, img_name)
    if os.path.exists(path):
        print(f"\n--- {img_name} ---")
        colors = get_dominant_color(path)
        for color, count in colors:
            hex_color = '#{:02x}{:02x}{:02x}'.format(color[0], color[1], color[2])
            print(f"Color: {hex_color} (RGB: {color}) - Count: {count}")
