# Lesson 2.5: Preflight, Packaging & PDF Export

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Run and interpret a preflight check
- Fix common preflight errors
- Package a document for printer handoff
- Export a print-ready PDF/X-4 file

---

## Materials Needed

- InDesign (completed 16-page magazine from previous lessons)
- Adobe Acrobat Pro (for PDF inspection)
- [Preflight Checklist](../../checklists/preflight-checklist.md)
- [Printer Handoff Guide](../../production-guides/printer-handoff.md)

---

## Teacher Script

### Introduction (5 minutes)

"You've designed your 16-page magazine. But it's not finished until it passes preflight. Preflight is InDesign's quality control system — it checks for missing fonts, missing images, overset text, color issues, and more.

Professional printers will reject files that don't pass preflight. Let's make sure yours won't."

### Part 1: Running Preflight (20 minutes)

"Window > Output > Preflight.

The Preflight panel has three sections:
1. **Profile dropdown** — choose what to check
2. **Info section** — lists errors
3. **Page indicator** — which pages have errors

InDesign comes with built-in profiles. Choose **[Basic]** (working) or create your own.

Click the small triangle to expand the error list. Every red X is an issue.

Let's look at common errors:

**(Open the preflight panel and work through each error type)**

1. **Missing Font** — the font isn't installed or activated. Fix: install the font or replace with another.
2. **Missing Link** — an image file was moved or deleted. Fix: relink in the Links panel.
3. **Overset Text** — text doesn't fit in its frame. Fix: extend the frame or edit the text.
4. **RGB Image in CMYK Document** — some printers require all images in CMYK. Fix: convert in Photoshop or use Edit > Edit Original.

Run preflight now. Fix every error until the panel shows a green checkmark."

**Demonstration:** Show the Preflight panel. Trigger each error type and show how to fix it.

### Part 2: Advanced Preflight Profiles (15 minutes)

"The [Basic] profile is a starting point. For real production, you need custom profiles.

Go to Preflight panel menu > Define Profiles.

Create a profile for your target printer:

- **General:** Name it 'IngramSpark' or 'My Printer'
- **Links:** Check 'Missing Links' and 'Modified Links'
- **Color:** Check 'RGB Images', 'Spot Colors'
- **Text:** Check 'Overset Text', 'Missing Fonts'
- **Images:** Set minimum resolution to 300 PPI

Save it. Now select it from the dropdown.

Professional tip: **match your preflight profile to your printer's specifications.** If your printer requires PDF/X-4, create a profile that checks for that.

Save the profile as a .idpp file so you can share it with colleagues."

### Part 3: Packaging (15 minutes)

"Once preflight passes, it's time to **package** your file. File > Package.

InDesign will run preflight one more time. If it passes, you see the Packaging dialog.

Fill in:
- **Contact:** Your name
- **Company:** Your company
- **Job:** Project title

Click **Package**. Choose a folder location.

InDesign creates:
- The .indd file
- A Links folder with all placed images
- A Document Fonts folder with all fonts used
- A preflight report (.idml report)

This is called a **handoff package**. This is what you send to printers, clients, or colleagues.

**Never send a raw .indd file without packaging it first.** "

**Demonstration:** Package the 16-page magazine. Show the resulting folder structure. Open the preflight report PDF.

### Part 4: PDF/X-4 Export (20 minutes)

"Now let's create the print-ready PDF.

File > Adobe PDF Presets > Press Quality — but don't use it directly. We need to customize.

Choose **PDF/X-4** from the preset menu. This is the modern standard for print PDFs.

Settings to verify:

**General:**
- Compatibility: Acrobat 5 (PDF 1.4) or higher
- Check: Optimize for Fast Web View (uncheck for print)

**Compression:**
- Color Images: Bicubic Downsampling to 300 PPI
- Grayscale Images: Bicubic Downsampling to 300 PPI
- Compression: Automatic (JPEG 2000)

**Marks and Bleeds:**
- Check: Use Document Bleed Settings
- Check: Crop Marks (if printer requires them)
- Offset: 0.0833 inches (standard)

**Output:**
- Color Conversion: Convert to Destination
- Destination: Document CMYK or printer's specified profile
- PDF/X: Check 'Output Intent'

Click **Export**.

Now open the PDF in Acrobat Pro. Go to **Output Preview** (Tools > Print Production > Output Preview). Check separations. Verify that no spot colors appear unexpectedly."

**Demonstration:** Export a PDF/X-4. Open in Acrobat. Show Output Preview. Show how to check for spot colors, overprint, and separations.

### Student Activity (15 minutes)

"Complete this workflow on your 16-page magazine:

1. Run preflight — fix all errors
2. Create a custom preflight profile
3. Package your document
4. Export PDF/X-4
5. Verify the PDF in Acrobat Output Preview

When you're done, you have a print-ready magazine."

---

## Homework

Polish your **16-page magazine** based on the preflight findings. Submit the packaged file and print-ready PDF.

**Next:** [Stage 3: Long-Form Systems](../../curriculum/stage-3-long-form-systems.md) — book files, TOC, indexes, and cross-references.
