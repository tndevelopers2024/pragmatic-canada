import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_after_desk_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-three-sections-after.png'
tab_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_after_tab_raw.png'
mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_after_mob_raw.png'

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=1440,6800', '--virtual-time-budget=2500', f'--screenshot={desk_raw}', url], check=True)
im_d = Image.open(desk_raw)
# Save combined desktop overview for checklist + 2 detailed bands in scratch
im_d.crop((0, 3150, 1440, 5850)).save(desk_out)
im_d.crop((0, 3150, 1440, 4600)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_desk_top.png')
im_d.crop((0, 4550, 1440, 5950)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_desk_bot.png')

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=820,8200', '--virtual-time-budget=2500', f'--screenshot={tab_raw}', url], check=True)
im_t = Image.open(tab_raw)
im_t.crop((0, 3900, 820, 6900)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_tab_crop.png')

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=515,9600', '--virtual-time-budget=2500', f'--screenshot={mob_raw}', url], check=True)
im_m = Image.open(mob_raw)
im_m.crop((0, 4800, 515, 7200)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_mob_1.png')
im_m.crop((0, 7200, 515, 9200)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_3sec_mob_2.png')

print('ADHD 3 sections captures complete')
