import re

checklist_path = 'canada-changes/client-change-checklist-2.md'

with open(checklist_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Split on sections by '---'
chunks = text.split('\n---')
print(f"Total raw chunks: {len(chunks)}")

kept_chunks = []
testimonials_chunk = None

for chunk in chunks:
    # Check if this chunk is website-edits-testimonials
    if 'website-edits-testimonials' in chunk:
        if testimonials_chunk is None:
            testimonials_chunk = chunk.strip()
    else:
        s = chunk.strip()
        if s:
            kept_chunks.append(s)

if testimonials_chunk:
    kept_chunks.append(testimonials_chunk)

eyebrow_entry = """<a id="website-edits-testimonials-eyebrow"></a>

> Website edits.docx — Oval Eyebrow Badge Above Client Experiences Heading (/results)  
> Added an oval box badge matching the exact color styling of the reference category badge above the "Client Experiences & Testimonials" heading on the Results page (`/results`):
> - Wording: "REAL CLIENTS REAL OUTCOMES" (uppercase, 700 weight, subtle letter spacing).
> - Exact color matching reference:
>   - Background: Light mint green / teal (`rgba(72, 184, 150, 0.12)`).
>   - Border: Subtle teal stroke (`1px solid rgba(72, 184, 150, 0.28)`).
>   - Text color: Dark forest teal (`#0E6258`).
>   - Shape: Smooth oval / pill contour (`border-radius: 9999px`).
>   - Subtle elevation shadow (`0 2px 8px rgba(14, 98, 88, 0.04)`).
> - Horizontally centered directly above the section title with balanced vertical spacing (`16px` bottom margin).

<a id="website-edits-testimonials-eyebrow-before-and-after"></a>

| Before | After |
| --- | --- |
| ![Before](screenshots/2026-11-27-docx-testimonials-eyebrow-before.png) | ![After](screenshots/2026-11-27-docx-testimonials-eyebrow-after.png) |

`/results`

- [x] Done · 2026-11-27

<!-- approval: pending -->"""

kept_chunks.append(eyebrow_entry.strip())

final_content = '\n\n---\n\n'.join(kept_chunks) + '\n\n---\n'

with open(checklist_path, 'w', encoding='utf-8') as f:
    f.write(final_content)

print("Saved cleaned checklist!")
