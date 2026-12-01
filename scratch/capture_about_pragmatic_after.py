import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

raw_d = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_about_desk_raw.png'
out_d = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-about-pragmatic-after.png'

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=1440,12000', '--virtual-time-budget=3000', f'--screenshot={raw_d}', url], check=True)

im_d = Image.open(raw_d)
# Locate .pn-about-pragmatic-section: near 10800-11600
im_d.crop((0, 10700, 1440, 11800)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_test_crop.png')
print('Desktop raw captured, size:', im_d.size)
