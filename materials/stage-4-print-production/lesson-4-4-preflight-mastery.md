# Lesson 4.4: Preflight Mastery

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Create custom preflight profiles
- Batch-preflight multiple files
- Fix all common preflight errors
- Automate preflight in production workflows

---

## Materials Needed

- InDesign + Acrobat Pro
- [Preflight Checklist](../../checklists/preflight-checklist.md)
- A document with intentional errors (create one ahead of time)

---

## Teacher Script

### Introduction (5 minutes)

"Preflight is your safety net. It catches errors before your printer does. A printer who receives a failing preflight file will either reject it (delaying your project) or charge you a fix fee.

Professional production designers run preflight before they save — every time."

### Part 1: InDesign Preflight Panel (20 minutes)

"Window > Output > Preflight.

**(Open the Preflight panel)**

The panel shows:
- Green check: No errors
- Red X: Errors found
- Yellow warning: Something to check

Click the arrow to expand errors. Each error shows:
- Error type (Missing Link, Missing Font, etc.)
- Page number
- Specific item

Common fixes from inside the panel:
- Missing Font: Right-click > Find Font. Replace with an active font.
- Missing Link: Right-click > Relink. Navigate to the image.
- Overset Text: Right-click > Go to page. Extend the text frame or edit text.
- RGB Image: Convert in Photoshop or use Edit > Edit Original.

**The goal is zero errors.** Not one, not almost — zero."

**Demonstration:** Open a document with errors. Fix each one from the Preflight panel.

### Part 2: Custom Preflight Profiles (25 minutes)

"The built-in [Basic] profile checks the essentials. For real production, create custom profiles.

Preflight panel menu > Define Profiles.

Create 'My Printer Profile':

**(Build the profile together)**

- **General:** Name, category
- **Links:** Check: Missing Links, Modified Links, Unresolved OPI Links
- **Color:** Check: RGB Images, Spot Colors (if unexpected), Overprint
- **Text:** Check: Overset Text, Missing Fonts, Glyph Missing
- **Images:** Set minimum resolution: 300 PPI
- **Objects:** Check: Strokes under 0.2pt
- **Document:** Check: Bleed (set to 0.125in), Page Count

Save as: My Printer Profile.idpp

Now set this as your **Working Profile**. Every time you open InDesign, any open document gets continuously preflighted against this profile.

Share .idpp files with your team. Consistent profiles mean consistent output."

**Demonstration:** Create a custom profile. Save it. Apply it. Show continuous preflight.

### Part 3: Batch Preflight (15 minutes)

"Book files make batch preflight easy.

Open your Book panel. Select all chapters. Book panel menu > Preflight Book.

InDesign checks every chapter and shows a summary.
- Green: All chapters pass
- Red: At least one chapter has errors

Click each chapter to see its specific errors. Fix them, then Preflight Book again.

For stand-alone files, use the **Preflight Profile Runner** script (Window > Utilities > Scripts). It can preflight multiple files without opening them."

**Demonstration:** Preflight a Book file. Show the summary. Fix errors across chapters.

### Part 4: Acrobat Preflight (15 minutes)

"After you export PDF/X-4, run an additional preflight in Acrobat.

Tools > Print Production > Preflight.

Search for and run:
1. 'PDF/X-4 Compliance' — verify the standard
2. 'Print-ready check' — general production check
3. 'Report for specific criteria' — custom report

Acrobat can also **fix** some issues automatically — but be careful. Always understand what a fix does before applying it.

Set up Preflight droplets — saved presets you can drag-and-drop files onto for automated checking."

**Demonstration:** Run Acrobat preflight. Show fix options. Show report generation.

### Student Activity (10 minutes)

"Create a custom preflight profile for your printer. Include:
1. Minimum 300 PPI for images
2. Bleed 0.125 inches minimum
3. No missing fonts
4. No missing links
5. No overset text

Run it against your current document. Fix all errors."

---

## Homework

Use the [Preflight Checklist](../../checklists/preflight-checklist.md) to verify your project document. Fix every issue. Save the preflight report.

**Next:** [Lesson 4.5](lesson-4-5-printer-handoff.md) — printer handoff and physical proofing.
