from PIL import Image

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_desk_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-research-redesign-after.png'

im_d = Image.open(desk_raw)
im_d.crop((0, 3415, 1440, 4640)).save(desk_out)
print('Saved final desktop after crop')
