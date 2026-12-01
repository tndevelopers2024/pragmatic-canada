from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_faq_after_raw.png')
out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-faq-after.png'

im.crop((0, 10180, 1440, 11150)).save(out)
print('Recropped final FAQ after screenshot')
