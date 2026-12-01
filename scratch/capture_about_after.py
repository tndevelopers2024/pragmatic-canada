import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/weight-loss'

raw_desk = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_pragmatic_desk_raw.png'
raw_tab = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_pragmatic_tab_raw.png'
raw_mob = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\about_pragmatic_mob_raw.png'

for label, width, height, out_path in [
    ('Desktop 1440', 1440, 7500, raw_desk),
    ('Tablet 820', 820, 8200, raw_tab),
    ('Mobile 390', 390, 9500, raw_mob),
]:
    subprocess.run([
        chrome,
        '--headless=new',
        '--disable-gpu',
        '--force-device-scale-factor=1',
        f'--window-size={width},{height}',
        '--virtual-time-budget=2000',
        f'--screenshot={out_path}',
        url,
    ], check=True)
    im = Image.open(out_path)
    print(f'{label} captured:', im.size)
