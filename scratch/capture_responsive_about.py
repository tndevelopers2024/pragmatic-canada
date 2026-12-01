import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

# Tablet
tab_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_tab_raw.png'
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=820,13000', '--virtual-time-budget=2500', f'--screenshot={tab_raw}', url], check=True)
im_t = Image.open(tab_raw)
im_t.crop((0, 11000, 820, 12600)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_tab_crop.png')

# Mobile
mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_mob_raw.png'
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=515,15000', '--virtual-time-budget=2500', f'--screenshot={mob_raw}', url], check=True)
im_m = Image.open(mob_raw)
im_m.crop((0, 13000, 515, 14800)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_mob_crop.png')

print('Tablet and mobile crops saved')
