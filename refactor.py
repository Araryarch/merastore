import os
import re

files_to_process = [
    r"c:\Users\ararya\Documents\merastore\src\app\page.tsx",
    r"c:\Users\ararya\Documents\merastore\src\app\product\[id]\page.tsx",
    r"c:\Users\ararya\Documents\merastore\src\app\checkout\[id]\page.tsx",
    r"c:\Users\ararya\Documents\merastore\src\app\dashboard\buyer\page.tsx",
    r"c:\Users\ararya\Documents\merastore\src\app\dashboard\seller\page.tsx",
]

def remove_header_footer(content):
    # Remove <header>...</header> entirely
    content = re.sub(r"<header.*?</header>", "", content, flags=re.DOTALL)
    # Remove <footer>...</footer> entirely
    content = re.sub(r"<footer.*?</footer>", "", content, flags=re.DOTALL)
    return content

def reduce_redness(content):
    # Replace excessive border-primary with border-border
    content = content.replace("border-primary", "border-border")
    # Actually wait, we still want bg-primary for buttons.
    # Let's replace text-stroke-primary with text-stroke
    content = content.replace("text-stroke-primary", "text-stroke")
    # Turn text-primary into text-foreground in places where it's too much, like labels
    # but we can leave text-primary for actual accents.
    # To be safe, just changing border-primary to border-border is enough to remove 80% of the red borders.
    return content

for file_path in files_to_process:
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        content = remove_header_footer(content)
        content = reduce_redness(content)
        
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Processed {file_path}")
    else:
        print(f"File not found {file_path}")

