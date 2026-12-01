import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_h1_title_before_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-12-01-docx-adhd-hero-title-update-before.png'

subprocess.run([
    chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1',
    '--window-size=1440,1250', '--virtual-time-budget=2500',
    f'--screenshot={desk_raw}', url,
], check=True)
im_d = Image.open(desk_raw)
im_d.crop((0, 75, 1440, 1080)).save(desk_out)
print('Saved before screenshot')
