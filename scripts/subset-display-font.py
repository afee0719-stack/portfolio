"""Build the renamed OFL display subset from the official Smiley Sans 2.0.1 TTF."""
import sys
import string
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


text = "多端多场景体验设计从视觉表达走向企业产品与治理让真正落地" + string.ascii_letters
font = TTFont(sys.argv[1])
options = subset.Options()
options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17]
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)

# Subsets are modified fonts, so replace the original reserved family names.
names = {
    1: "AFEE Display Subset",
    2: "Oblique",
    3: "AFEE Display Subset 1.0",
    4: "AFEE Display Subset Oblique",
    6: "AFEEDisplaySubset-Oblique",
    16: "AFEE Display Subset",
    17: "Oblique",
}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())

font.flavor = "woff2"
destination = Path(__file__).resolve().parents[1] / "src/assets/afee-display-subset.woff2"
font.save(destination)
print(f"{destination.name}: {destination.stat().st_size} bytes; {len(set(text))} glyphs")
