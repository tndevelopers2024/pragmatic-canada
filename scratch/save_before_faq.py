from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_full_raw.png')
out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-faq-before.png'

im.crop((0, 10180, 1440, 10780)).save(out)
print('Saved full before screenshot')
