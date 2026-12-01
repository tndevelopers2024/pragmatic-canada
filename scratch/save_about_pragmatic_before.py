from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_faq_after_raw.png')
out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-about-pragmatic-before.png'

# Crop from y=10800 to y=11400 (bottom of FAQ and Explore More Nutrition Services)
im.crop((0, 10700, 1440, 11450)).save(out)
print('Saved about pragmatic before crop')
