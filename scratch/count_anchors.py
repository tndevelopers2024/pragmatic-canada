import re

with open('canada-changes/client-change-checklist.md', 'r', encoding='utf-8') as f:
    t1 = f.read()
with open('canada-changes/client-change-checklist-2.md', 'r', encoding='utf-8') as f:
    t2 = f.read()

a1 = re.findall(r'<a id="([^"]+)"></a>', t1)
a2 = re.findall(r'<a id="([^"]+)"></a>', t2)

print('Checklist 1 anchors:', len(a1))
print('Checklist 2 anchors:', len(a2))
