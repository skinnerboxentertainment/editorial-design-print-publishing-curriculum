# Printer Handoff Guide

A checklist and workflow for preparing and delivering commercial print files.

## Before Handoff

### 1. Confirm Printer Specifications
- [ ] Trim size confirmed in writing
- [ ] Bleed and safety margin requirements confirmed
- [ ] Accepted PDF/X standard confirmed
- [ ] Color space requirements confirmed (CMYK or allow RGB)
- [ ] ICC profile specified (or confirm printer's default)
- [ ] Binding method and spine calculation confirmed
- [ ] Paper/stock options reviewed
- [ ] Proofing process understood (digital, contract, physical)
- [ ] Turnaround time and delivery method confirmed

### 2. Prepare Files
- [ ] Run preflight with appropriate profile (match printer's requirements)
- [ ] Fix all preflight errors
- [ ] Verify page count and ordering
- [ ] Check that bleed extends to correct edge on all pages
- [ ] Verify all images are linked and up to date
- [ ] Package InDesign file (collect all fonts, links, and a preflight report)

### 3. Create Handoff Package

Include:
- **Print-ready PDF** — Single PDF/X file with correct output intent
- **Packaged InDesign files** — .indd, links folder, fonts folder, preflight report
- **Specification sheet** — One page noting: trim size, bleed, binding, paper, color, PDF standard, any special instructions
- **Cover file** — If separate, verify template from printer
- **Proof approval** — Signed off on digital or physical proof

## Delivery Checklist

- [ ] File naming is clear and intentional (e.g., `project-title_print-ready_v2.pdf`)
- [ ] File transfer method confirmed (FTP, Dropbox, printer's upload portal)
- [ ] All fonts embedded (check Acrobat Properties → Fonts)
- [ ] Printer marks correct (crop marks, color bars, slug — only if requested)
- [ ] Links checked (no missing or modified images)
- [ ] Proof requested or approved

## Common Mistakes

- Bleed missing or inconsistent (0.125" minimum, verify per printer)
- Fonts not embedded (subset embedding is fine)
- RGB images in a CMYK-only workflow
- Spot color unintentionally introduced
- Page count doesn't match printer's signature requirements
- Spine width calculated incorrectly for page count + paper thickness
- Black text set to rich black instead of 100K
- TAC exceeds printer's ink limit

## Resources

- IngramSpark File Creation Guide — https://www.ingramspark.com/hubfs/downloads/file-creation-guide.pdf
- Lulu PDF Creation Settings — https://help.lulu.com/en/support/solutions/articles/64000255519-pdf-creation-settings
- Blurb Bookmaking Tools — https://support.blurb.com/hc/en-us/categories/201166566-Bookmaking-Design-Tools
- Adobe: Package files for output — https://helpx.adobe.com/indesign/desktop/print/preflight/package-files-for-output.html
- Adobe: Preflight files before handoff — https://helpx.adobe.com/indesign/using/preflighting-files-handoff.html
