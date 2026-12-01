import subprocess
from PIL import Image

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
url = 'http://127.0.0.1:5174/more-care/adhd-nutrition'

desk_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_desk_raw.png'
desk_out = r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-research-redesign-after.png'
tab_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_tab_raw.png'
mob_raw = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\scratch\adhd_research_after_mob_raw.png'

# Desktop
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=1440,7000', '--virtual-time-budget=2500', f'--screenshot={desk_raw}', url], check=True)
im_d = Image.open(desk_raw)
print(f'Desktop total height: {im_d.size}')

# Tablet
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=820,8400', '--virtual-time-budget=2500', f'--screenshot={tab_raw}', url], check=True)
im_t = Image.open(tab_raw)
print(f'Tablet total height: {im_t.size}')

# Mobile
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--force-device-scale-factor=1', '--window-size=515,9800', '--virtual-time-budget=2500', f'--screenshot={mob_raw}', url], check=True)
im_m = Image.open(mob_raw)
print(f'Mobile total height: {im_m.size}')
