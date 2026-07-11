# Lesson 4.3: PDF/X Standards & Export

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Explain the difference between PDF/X-1a, PDF/X-3, PDF/X-4, and PDF/X-6
- Configure InDesign PDF export for each standard
- Choose the right standard for different printing scenarios
- Verify PDF/X compliance in Acrobat

---

## Materials Needed

- InDesign (completed document)
- Adobe Acrobat Pro
- [PDF/X Standards Guide](../../production-guides/pdf-x-standards.md)

---

## Teacher Script

### Introduction (5 minutes)

"PDF/X is the ISO standard for graphic arts file exchange. It's not just a PDF — it's a PDF with rules. Rules ensure that the file a printer receives is exactly what the designer intended.

Different printers accept different PDF/X versions. Knowing which one to use — and why — is a core production skill."

### Part 1: The PDF/X Family (25 minutes)

"Let's walk through each standard. I'll explain when to use each one.

**(Project the PDF/X Guide)**

**PDF/X-1a** (ISO 15930-1)
- CMYK and spot colors only
- No RGB, no transparency, no layers
- All fonts embedded
- Output intent required
- When to use: Legacy offset printers, some trade printers
- Limitation: You must flatten transparency before export

**PDF/X-3** (ISO 15930-3)
- Allows RGB in a color-managed workflow
- ICC profiles embedded
- No transparency
- When to use: Printers who want RGB+CMYK but don't support transparency

**PDF/X-4** (ISO 15930-7) — THE RECOMMENDED STANDARD
- Supports RGB, CMYK, spot, Lab
- Supports live transparency (no flattening required)
- Supports layers
- ICC profiles embedded
- Output intent required
- When to use: Modern print workflow. Preferred by most POD platforms
- This is what you should use 90% of the time

**PDF/X-6** (ISO 15930-8)
- Based on PDF 2.0
- Latest features
- When to use: Printers who support PDF 2.0 (still rare)

**Rule of thumb:** If a printer accepts PDF/X-4, use it. If they require PDF/X-1a, test your transparency."

**Demonstration:** Show the PDF preset dialog for each standard. Compare the options available.

### Part 2: Exporting PDF/X-4 (25 minutes)

"Let's export a real document to PDF/X-4.

File > Adobe PDF Presets > [PDF/X-4 2008]

**(Walk through each setting panel)**

**General:**
- Compatibility: Acrobat 5 (PDF 1.4) or higher
- Standard: PDF/X-4 2008
- Embed Page Thumbnails: Unchecked (adds file size)
- Optimize for Fast Web View: Unchecked (this is for print)

**Compression:**
- Color Images: Bicubic Downsampling to 300 PPI for images above 450 PPI
- Grayscale Images: Same
- Monochrome Images: Downsampling to 1200 PPI
- Compression: JPEG 2000 (best quality) or Automatic
- Image Quality: Maximum

**Marks and Bleeds:**
- Use Document Bleed Settings: CHECKED
- If not set: Bleed: 0.125 inches
- Include Slug Area: unchecked

**Output:**
- Color Conversion: Convert to Destination (for print)
- Destination: Document CMYK — or your printer's profile
- Include Output Intent: CHECKED (this is required for PDF/X)
- Output Intent Profile: matches your Destination

**Advanced:**
- Transparency Flattener: High Resolution
- Overprint: Preserve (checked for print)

Click Export.

Now open the PDF in Acrobat. File > Properties. Go to the **Description** tab. Check that it says 'PDF/X-4:2008' next to 'PDF/X Standard:'."

**Demonstration:** Export PDF/X-4. Verify in Acrobat properties.

### Part 3: Verifying PDF/X in Acrobat (15 minutes)

"Acrobat Pro has tools to verify PDF/X compliance.

Tools > Print Production > Preflight

In the right panel, search for 'PDF/X-4'. Choose 'Verify compliance with PDF/X-4.'

Run the check. It will report:
- Pass: Your file is compliant
- Fail: Specific issues to fix (missing fonts, no output intent, etc.)

Also use **Output Preview** (Tools > Print Production > Output Preview):
- Separations: Verify only the expected CMYK plates appear
- Color Warnings: Show out-of-gamut colors
- Transparency: Flattened or live?
- TAC: Check total area coverage

Output Preview is your new best friend. Learn every feature."

**Demonstration:** Run PDF/X-4 verification. Show Output Preview separations.

### Student Activity (25 minutes)

"1. Export your document as PDF/X-4
2. Verify compliance in Acrobat Preflight
3. Use Output Preview to check separations
4. Check TAC
5. Then export as PDF/X-1a — compare the file size and features

Which standard did your chosen printer require? What differences did you notice?"

---

## Homework

Research the PDF/X requirements for 3 printers (IngramSpark, Lulu, Blurb, or KDP). Export a test document to each printer's spec.

**Next:** [Lesson 4.4](lesson-4-4-preflight-mastery.md) — preflight mastery.
