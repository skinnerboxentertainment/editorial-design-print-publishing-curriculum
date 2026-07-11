# Color Management Guide

## Core Concepts

### Color Spaces
- **RGB** — Used for screens, cameras, and web. Larger gamut.
- **CMYK** — Used for commercial printing. Four-color process (Cyan, Magenta, Yellow, Black).
- **Lab** — Device-independent color space. Used as an intermediary for conversions.

### ICC Profiles
ICC profiles describe how a device reproduces color. Common profiles:

| Profile | Use Case |
|---|---|
| sRGB IEC61966-2.1 | Web, screen viewing |
| Adobe RGB (1998) | Wider gamut, good for print photography |
| Coated FOGRA39 (ISO 12647-1) | European offset printing |
| US Web Coated (SWOP) v2 | US web offset printing |
| GRACoL 2006 (Coated) | US commercial sheet-fed printing |
| Uncoated FOGRA29 | European uncoated paper |

### Rendering Intents

| Intent | Use When |
|---|---|
| Perceptual | Photographic images with out-of-gamut colors |
| Relative Colorimetric | Most print work; maps white point |
| Absolute Colorimetric | Proofing (simulates paper white) |
| Saturation | Charts, graphs, business graphics |

## CMYK Workflow

### Recommended: Convert at End
1. Work in RGB throughout the design process
2. Soft-proof in CMYK using the target profile
3. Convert to CMYK at final PDF export
4. Verify in Acrobat Output Preview

### Alternative: Work in CMYK
1. Assign CMYK profile at document creation
2. Convert all RGB images to CMYK before placing
3. No conversion at export (CMYK → CMYK pass-through)

## Spot Color (Pantone)

- Used for brand colors, special inks, or when CMYK cannot reproduce a color
- Specify as spot (not process) in InDesign
- Each spot color adds a printing plate (and cost)
- Verify with printer that spot color will be honored

## Preflight Color Checks

- [ ] No unintended spot colors (check separations panel)
- [ ] Black text set to 100K only (not rich black)
- [ ] Large black areas use rich black (C30 M20 Y20 K100 or similar)
- [ ] Overprint previewed and intentional
- [ ] TAC (Total Area Coverage) within printer limits (typically 300% for coated, 240% for uncoated)
- [ ] Output intent matches printing condition

## Resources

- International Color Consortium — https://www.color.org/
- ICC: Introduction to profiles — https://www.color.org/iccprofile.xalter
- Adobe Color Management documentation — https://helpx.adobe.com/
- X-Rite color education — https://www.xrite.com/learning-color-education
