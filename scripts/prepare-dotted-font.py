"""Select Fira Code's existing dotted zero for CSS, SVG and Canvas alike.

Run with Python and fonttools installed. Original outlines, variation tables,
font names, copyright metadata and SIL OFL licensing remain intact.
"""
from pathlib import Path
from fontTools.ttLib import TTFont

fonts = Path(__file__).resolve().parents[1] / 'src/lib/assets/fonts'
font = TTFont(fonts / 'FiraCode-Variable.ttf')
dotted_zero = 'zero.zero'
assert dotted_zero in font.getGlyphOrder()
for table in font['cmap'].tables:
    if table.isUnicode() and ord('0') in table.cmap:
        table.cmap[ord('0')] = dotted_zero
font.save(fonts / 'FiraCode-Dotted-Variable.ttf')
print('Saved Fira Code with the dotted zero as the default glyph.')
