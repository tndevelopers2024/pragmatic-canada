from PIL import Image

im_m = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_mob_raw.png')
im_m.crop((0, 14200, 515, 15000)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_mob_crop_section.png')
print('Mobile section crop saved')
