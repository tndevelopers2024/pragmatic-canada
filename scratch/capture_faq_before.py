import subprocess
from PIL import Image

raw_desk = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\faq_before_raw.png'
out_desk = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-28-docx-weight-faq-before.png'

# 1. Desktop 1440
subprocess.run([
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--disable-gpu',
    '--window-size=1440,6500',
    f'--screenshot={raw_desk}',
    'http://127.0.0.1:5174/more-care/weight-loss'
], check=True)

im_desk = Image.open(raw_desk)
print("Desktop raw captured:", im_desk.size)

# Crop showing the closing consultation section and area below it
# In previous capture: closing section was around y = 5070 to 5490
crop_desk = im_desk.crop((0, 4900, 1440, im_desk.height))
crop_desk.save(out_desk)
print("Desktop before crop saved:", crop_desk.size)
