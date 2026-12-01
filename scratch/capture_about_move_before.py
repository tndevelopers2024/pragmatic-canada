import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/about'
raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_move_before_raw.png'

subprocess.run([
    chrome,
    '--headless=new',
    '--disable-gpu',
    '--force-device-scale-factor=1',
    '--window-size=1440,12000',
    '--virtual-time-budget=2500',
    f'--screenshot={raw}',
    url,
], check=True)

im = Image.open(raw)
print('About page raw before captured:', im.size)
