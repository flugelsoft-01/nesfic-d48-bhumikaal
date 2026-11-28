import re
from pathlib import Path

text = Path("docs/proposal_sections.md").read_text(encoding="utf-8")
sections = re.split(r"^##\s+", text, flags=re.M)[1:]

print(f"{'Section':<55} {'Words':>6}  Status")
print("-" * 70)
all_ok = True
for sec in sections:
    lines = sec.strip().splitlines()
    title = lines[0].strip()
    body = "\n".join(lines[1:]).strip()
    words = len(body.split())
    status = "OK" if words <= 500 else "OVER LIMIT!"
    if words > 500:
        all_ok = False
    print(f"{title[:54]:<55} {words:>6}  {status}")

if not all_ok:
    raise SystemExit(1)
print("\nAll 12 sections are strictly within the 500-word limit!")
