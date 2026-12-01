from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_full_raw.png')
im.crop((0, 9800, 1440, 11000)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\slice3.png')
print('Slice 3 saved')
