import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/about'

raw_desk = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_note_after_desk_raw.png'
raw_mob = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_note_after_mob_raw.png'

subprocess.run([
    chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1',
    '--window-size=1440,15500', '--virtual-time-budget=2500',
    f'--screenshot={raw_desk}', url,
], check=True)

subprocess.run([
    chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1',
    '--window-size=515,17500', '--virtual-time-budget=2500',
    f'--screenshot={raw_mob}', url,
], check=True)

im_d = Image.open(raw_desk)
im_m = Image.open(raw_mob)
print('Captured Desk:', im_d.size, 'Mob:', im_m.size)
