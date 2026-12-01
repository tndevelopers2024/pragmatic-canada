from PIL import Image

im_m = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_mob_raw.png')
print('Height:', im_m.size[1])
# Crop 14600 to 15600 or whatever end
im_m.crop((0, 14500, 515, min(15800, im_m.size[1]))).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_mob_crop_section2.png')
