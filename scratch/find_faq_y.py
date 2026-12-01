import subprocess
import json

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
# Use python to query or let's crop from 7000 to 8000
from PIL import Image

im = Image.open(r'C:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\screenshots\2026-11-30-docx-adhd-three-sections-after.png')
# Let's take a larger screenshot to find the exact y position of the FAQ
