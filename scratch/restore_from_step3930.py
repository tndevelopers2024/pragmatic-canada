import json

transcript_path = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.system_generated\logs\transcript_full.jsonl'
# If transcript_full doesn't exist, use transcript.jsonl
import os
if not os.path.exists(transcript_path):
    transcript_path = r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.system_generated\logs\transcript.jsonl'

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        if '"step_index":3930' in line:
            data = json.loads(line)
            for tc in data.get('tool_calls', []):
                print(tc.get('name'))
                args = tc.get('args', {})
                print("Overwrite:", args.get('Overwrite'))
                print("Append:", args.get('Append'))
                content = args.get('Content', '')
                print("Content length:", len(content))
                # If Overwrite=True was written, that was the entire file!
                if args.get('Overwrite') is True or args.get('Overwrite') == 'true':
                    with open(r'c:\Users\bvidy\Documents\GitHub\pragmatic-canada\canada-changes\client-change-checklist-2.md', 'w', encoding='utf-8') as out:
                        out.write(content)
                    print("Restored entire checklist file from step 3930!")
                else:
                    print("Content preview:", content[:200])
