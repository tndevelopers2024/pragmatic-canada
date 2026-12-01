import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_mealtimes_restyle_desk_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-comfortable-mealtimes-restyle-after.png'
tab_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_mealtimes_restyle_tab_raw.png'
mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_mealtimes_restyle_mob_raw.png'

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=1440,4200', '--virtual-time-budget=2500', f'--screenshot={desk_raw}', url], check=True)
Image.open(desk_raw).crop((0, 2400, 1440, 3450)).save(desk_out)

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=820,5000', '--virtual-time-budget=2500', f'--screenshot={tab_raw}', url], check=True)
Image.open(tab_raw).crop((0, 2850, 820, 4150)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_mealtimes_restyle_tab_crop.png')

subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=515,6200', '--virtual-time-budget=2500', f'--screenshot={mob_raw}', url], check=True)
Image.open(mob_raw).crop((0, 3700, 515, 5350)).save(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_mealtimes_restyle_mob_crop.png')

print('ADHD comfortable mealtimes restyle captures complete')
