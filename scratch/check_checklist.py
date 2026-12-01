import re
from collections import Counter

checklist_path = 'canada-changes/client-change-checklist-2.md'

with open(checklist_path, 'r', encoding='utf-8') as f:
    text = f.read()

anchors = re.findall(r'<a id="([^"]+)"></a>', text)
print(f"Total anchors found: {len(anchors)}")

counts = Counter(anchors)
dups = {k: v for k, v in counts.items() if v > 1}
if dups:
    print(f"Duplicate anchors ({len(dups)}):")
    for k, v in dups.items():
        print(f"  {k}: {v}")
else:
    print("Zero duplicate anchors! Checklist is completely clean.")
