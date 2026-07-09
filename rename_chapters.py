with open('index.html', 'r') as f:
    content = f.read()

# (chapter_id, old_title, new_title) — None means no change
renames = [
    ('ch01', 'Vision &amp; Philosophy', 'Vision &amp; Guiding Principles'),
    ('ch02', 'Product Strategy', 'Platform Strategy'),
    ('ch05', 'Ubiquitous Language', 'Ubiquitous Language &amp; Domain Model'),
    ('ch07', 'Event Architecture', 'Event-Driven Architecture'),
    ('ch08', 'Workflow Engine', 'Workflow Orchestration Engine'),
    ('ch09', 'Configuration Engine', 'Configuration &amp; Policy Engine'),
    ('ch10', 'ADX Control Plane', 'Platform Control Plane'),
    ('ch12', 'Identity &amp; Access', 'Identity &amp; Access Management'),
]

for cid, old, new in renames:
    # Match: <h2>OLD_TITLE</h2> preceded by ch-head that contains the chapter id
    # Since chapters are on long lines, we need a specific pattern
    old_pattern = f'id="{cid}"><header class="ch-head" data-reveal><div class="ch-num">Chapter'
    
    # Find the position and then look for the h2
    idx = content.find(old_pattern)
    if idx >= 0:
        # Find the h2 tag after this position
        h2_start = content.find('<h2>', idx)
        h2_end = content.find('</h2>', h2_start)
        if h2_start >= 0 and h2_end >= 0:
            current_h2 = content[h2_start:h2_end+5]
            expected_h2 = f'<h2>{old}</h2>'
            new_h2 = f'<h2>{new}</h2>'
            if current_h2 == expected_h2:
                content = content[:h2_start] + new_h2 + content[h2_end+5:]
                print(f'{cid}: "{old}" → "{new}" ✓')
            else:
                print(f'{cid}: expected "{expected_h2}" but found "{current_h2}" ✗')
    else:
        print(f'{cid}: pattern not found ✗')

with open('index.html', 'w') as f:
    f.write(content)
print("\nDone")
