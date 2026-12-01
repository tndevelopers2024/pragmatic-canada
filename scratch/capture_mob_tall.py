import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_mob_tall.png'
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=515,17000', '--virtual-time-budget=2500', f'--screenshot={mob_raw}', url], check=True)
im_m = Image.open(mob_raw)
im_m.crop((0, 14700, 515, 16000)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_mob_tall_crop.png')
print('Captured mobile tall')
