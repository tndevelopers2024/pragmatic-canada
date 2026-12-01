import json
import os

transcript_path = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.system_generated\logs\transcript_full.jsonl'
if not os.path.exists(transcript_path):
    transcript_path = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.system_generated\logs\transcript.jsonl'

writes = []
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        if 'client-change-checklist-2.md' in line and 'write_file' in line:
            try:
                data = json.loads(line)
                step = data.get('step_index')
                for tc in data.get('tool_calls', []):
                    if tc.get('name') == 'write_file':
                        args = tc.get('args', {})
                        if 'client-change-checklist-2.md' in args.get('Path', ''):
                            writes.append((step, args.get('Overwrite'), args.get('Append'), len(args.get('Content', '')), args.get('Content')))
            except:
                pass

print(f"Total write_file calls: {len(writes)}")
for step, ow, app, length, content in writes:
    print(f"Step {step}: Overwrite={ow}, Append={app}, Length={length}")

# Find the last Overwrite=True
last_ow_idx = -1
for i, w in enumerate(writes):
    if w[1] is True or w[1] == 'true':
        last_ow_idx = i

print(f"Last Overwrite is at index {last_ow_idx} (step {writes[last_ow_idx][0] if last_ow_idx != -1 else 'none'})")

if last_ow_idx != -1:
    base_content = writes[last_ow_idx][4]
    for w in writes[last_ow_idx+1:]:
        if w[2] is True or w[2] == 'true':
            base_content += w[4]
    print("Reconstructed length:", len(base_content))
    with open('canada-changes/client-change-checklist-2.md', 'w', encoding='utf-8') as out:
        out.write(base_content)
    print("Successfully restored client-change-checklist-2.md!")
else:
    # If no Overwrite, we start from git base commit and append all
    with open('canada-changes/client-change-checklist-2.md', 'r', encoding='utf-8') as base_f:
        base_content = base_f.read()
    for w in writes:
        if w[2] is True or w[2] == 'true':
            base_content += w[4]
    print("Appended all to git base, total length:", len(base_content))
    with open('canada-changes/client-change-checklist-2.md', 'w', encoding='utf-8') as out:
        out.write(base_content)
    print("Successfully restored client-change-checklist-2.md from base + appends!")
