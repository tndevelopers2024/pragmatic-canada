from PIL import Image

im = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_desk_raw.png')
out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-about-pragmatic-after.png'

im.crop((0, 10700, 1440, 11750)).save(out)
print('Saved final desktop after screenshot')
