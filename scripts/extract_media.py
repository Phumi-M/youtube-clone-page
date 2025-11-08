import re
from pathlib import Path

base = Path(__file__).resolve().parents[0]
styles_path = base / '..' / 'styles.css'
responsive_path = base / '..' / 'responsive.css'

styles_path = styles_path.resolve()
responsive_path = responsive_path.resolve()

with styles_path.open('r', encoding='utf-8') as f:
    s = f.read()

# find @media blocks by scanning for '@media' and balanced braces
blocks = []
idx = 0
while True:
    m = s.find('@media', idx)
    if m == -1:
        break
    # find start of block
    start = m
    # find first '{' after m
    i = s.find('{', m)
    if i == -1:
        break
    # scan forward to find matching closing brace
    depth = 1
    j = i + 1
    while j < len(s) and depth > 0:
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
        j += 1
    end = j
    block = s[start:end]
    blocks.append((start, end, block))
    idx = end

if not blocks:
    print('No @media blocks found in styles.css')
    exit(0)

# load responsive content
with responsive_path.open('r', encoding='utf-8') as f:
    r = f.read()

appended = 0
for start,end,blk in reversed(blocks):
    if blk.strip() in r:
        # already present
        s = s[:start] + s[end:]
    else:
        # append to responsive
        r = r + "\n\n/* Extracted from styles.css */\n" + blk
        appended += 1
        s = s[:start] + s[end:]

with styles_path.open('w', encoding='utf-8') as f:
    f.write(s)

with responsive_path.open('w', encoding='utf-8') as f:
    f.write(r)

print(f'Extracted {len(blocks)} @media block(s) from styles.css.')
print(f'Appended {appended} new block(s) to responsive.css.')
print('Updated files:')
print(styles_path)
print(responsive_path)
