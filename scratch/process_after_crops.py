from PIL import Image

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_desk_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-research-redesign-after.png'
tab_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_tab_raw.png'
mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_mob_raw.png'

# Let's inspect where #adhd-nutrition-research is located on desktop
im_d = Image.open(desk_raw)
# Let's crop from 3400 to 4800 to see where it sits
im_d.crop((0, 3400, 1440, 4800)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\test_crop_desk.png')

# Tablet
im_t = Image.open(tab_raw)
im_t.crop((0, 3900, 820, 5600)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\test_crop_tab.png')

# Mobile
im_m = Image.open(mob_raw)
im_m.crop((0, 4800, 515, 7200)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\test_crop_mob.png')

print('Test crops saved')
