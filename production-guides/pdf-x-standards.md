# PDF/X Standards Reference

PDF/X standards are ISO specifications for reliable graphic arts file exchange. Selecting the correct standard ensures your file will be accepted by commercial printers.

## PDF/X-1a (ISO 15930-1)

- CMYK and spot color only
- No RGB, no transparency, no layers
- All fonts must be embedded
- Output intent required
- **Legacy use:** Still required by some offset printers

## PDF/X-3 (ISO 15930-3)

- Allows RGB and CMYK in a color-managed workflow
- ICC profiles must be embedded
- No transparency
- Output intent required
- **Use:** Color-managed workflows with mixed RGB/CMYK content

## PDF/X-4 (ISO 15930-7) — Recommended

- Supports RGB, CMYK, spot, Lab
- Supports transparency (live, no flattening required)
- Supports layers
- ICC profiles embedded
- Output intent required
- **Use:** Modern print workflow. Preferred by most printers

## PDF/X-6 (ISO 15930-8)

- Based on PDF 2.0
- Supports all PDF 2.0 features
- Extended color spaces (CIE L*a*b*, ICC)
- Output intent required
- **Use:** Latest standard, for printers who support PDF 2.0

## Quick Guide

| Need | Choose |
|---|---|
| Simple CMYK magazine | PDF/X-1a |
| Color-managed book with images | PDF/X-4 |
| Modern printer, unknown requirements | PDF/X-4 |
| Latest standards, future-proofing | PDF/X-6 |
| Printer requires specific version | Follow printer's spec |

## Verification

Always verify:
1. The printer's accepted PDF/X version
2. Preflight passes with the correct profile
3. All fonts are embedded
4. Output intent matches the printing condition
5. No overset text or missing links

## Resources

- Ghent Workgroup PDF/X Workflow guide — https://gwg.org/pdf-x-workflow/
- PDF Association PDF/X resources — https://pdfa.org/
- Adobe PDF export options — https://helpx.adobe.com/indesign/desktop/save-export-and-publish/save-and-export/adobe-pdf-export-options.html
