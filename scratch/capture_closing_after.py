import subprocess
from PIL import Image

raw_desk = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\closing_after_raw.png'
out_desk = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-28-docx-weight-closing-consultation-after.png'

# 1. Desktop 1440
subprocess.run([
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--disable-gpu',
    '--window-size=1440,5500',
    f'--screenshot={raw_desk}',
    'http://127.0.0.1:5174/more-care/weight-loss'
], check=True)

im_desk = Image.open(raw_desk)
print("Desktop raw captured:", im_desk.size)

# The before crop was (0, 5020, 1440, 5400), height 380.
# Let's crop from 5050 down to the end of the tinted closing section
crop_desk = im_desk.crop((0, 5070, 1440, 5490))
crop_desk.save(out_desk)
print("Desktop after crop saved:", crop_desk.size)

# 2. Tablet 820
raw_tab = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\closing_after_tab_raw.png'
subprocess.run([
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--disable-gpu',
    '--window-size=820,6000',
    f'--screenshot={raw_tab}',
    'http://127.0.0.1:5174/more-care/weight-loss'
], check=True)
print("Tablet captured")

# 3. Mobile 390
raw_mob = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\closing_after_mob_raw.png'
subprocess.run([
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--disable-gpu',
    '--window-size=390,7000',
    f'--screenshot={raw_mob}',
    'http://127.0.0.1:5174/more-care/weight-loss'
], check=True)
print("Mobile captured")
