import subprocess
import json
from PIL import Image

# Use headless Chrome to take a full page screenshot or locate .cn-expert
raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\meenu_raw.png'
before_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-28-docx-weight-meet-meenu-before.png'

subprocess.run([
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--disable-gpu',
    '--window-size=1440,5500',
    f'--screenshot={raw}',
    'http://127.0.0.1:5174/more-care/weight-loss'
], check=True)

print("Full screenshot captured.")
im = Image.open(raw)
print("Image size:", im.size)
