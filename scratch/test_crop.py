from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_faq_before_desk_raw.png')
# Check from 5500 to 7500
im.crop((0, 5800, 1440, 7200)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\test_faq_crop.png')
print('Cropped test')
