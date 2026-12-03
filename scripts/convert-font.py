#!/usr/bin/env python3
"""Convert a TTF/OTF font file to WOFF2 using fonttools."""
import sys
from fontTools.ttLib import TTFont

if len(sys.argv) < 3:
    print("Usage: python3 convert-font.py <input.ttf|otf> <output.woff2>")
    sys.exit(1)

src, dst = sys.argv[1], sys.argv[2]
font = TTFont(src)
font.flavor = "woff2"
font.save(dst)
print(f"Converted {src} -> {dst}")