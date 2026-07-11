# Lesson 4.5: Printer Handoff & Physical Proofing

**Duration:** 90 minutes
**Format:** Lecture and workshop

---

## Learning Objectives

By the end of this session, students will be able to:
- Create a complete printer handoff package
- Write a specification sheet for the printer
- Order and evaluate physical proofs
- Understand the proofing and approval workflow

---

## Materials Needed

- [Printer Handoff Guide](../../production-guides/printer-handoff.md)
- Completed document ready for print
- Printer spec sheet
- [Preflight Checklist](../../checklists/preflight-checklist.md)

---

## Teacher Script

### Introduction (5 minutes)

"The handoff is where all your work culminates. A clean, professional handoff tells the printer you know what you're doing and reduces the chance of errors.

A bad handoff — wrong file format, missing fonts, wrong bleed — costs time and money. A good handoff makes the printer your partner, not your adversary."

### Part 1: The Handoff Package (20 minutes)

"A complete handoff package contains:

1. **Print-Ready PDF** — Single PDF/X-4 with correct output intent
2. **Packaged InDesign Files** — InDesign package containing .indd, links, fonts, preflight report
3. **Specification Sheet** — One page with all production specs
4. **Cover Files** — If separate, using printer's cover template
5. **Proof Approval** — Signed digital proof or reference

Let's create the specification sheet. It should include:

```
Project: My Art Book
Trim Size: 8 x 10 inches
Pages: 120
Binding: Perfect bound
Paper: 80lb Cream
Cover: 12pt C1S matte laminate
Bleed: 0.125 inches
PDF Standard: PDF/X-4:2008
Color: CMYK, FOGRA39 profile
Fonts: All embedded
Preflight: Zero errors
Contact: [Your name]
Notes: [Special instructions]
```

The printer should be able to read this sheet and know exactly what to expect."

**Demonstration:** Create a spec sheet from a template. Show the package folder structure.

### Part 2: Ordering Proofs (20 minutes)

"Every printer offers proofs. There are three types:

**Digital Proof** — color-accurate print on stock similar to final paper. Approves color and layout.
**Physical Proof** — bound sample of your book. Approves binding, trim, and overall feel.
**Contract Proof** — legally binding proof that printer must match. Expensive, used for high-end work.

For POD, always order a **physical proof** on your first run. It costs $5-15 and saves you from discovering mistakes after printing 100 copies.

What to check on a physical proof:
- Spine alignment (text centered?)
- Page trim (consistent?)
- Color accuracy (close to screen?)
- Bleed (no white edges?)
- Paper feel (want a different stock?)
- Typography quality (crisp?)

**The golden rule:** Never approve a proof you haven't held in your hands."

### Part 3: Common Handoff Mistakes (15 minutes)

"Here are the most common handoff mistakes I see:

1. **Bleed missing** — elements stop at the trim line. Fix: Extend all edge-touching elements.
2. **Fonts not embedded** — Acrobat Properties > Fonts. Every font should say 'Embedded Subset.'
3. **RGB images in CMYK file** — Check Links panel and Output Preview.
4. **Unexpected spot colors** — A process color accidentally defined as spot. Check Separations.
5. **Wrong page count** — POD printers have signature constraints. 120 pages is fine. 121 is not.
6. **Spine too thin** — Minimum spine width for text on spine varies by printer. Usually 0.25-0.5 inches.
7. **No output intent** — PDF/X requires it. Verify in Preflight.
8. **Overprint issues** — Text set to overprint on a dark background becomes invisible. Check Overprint Preview.

Go through the [Preflight Checklist](../../checklists/preflight-checklist.md) one more time before every handoff."

### Student Activity: Handoff Simulation (30 minutes)

"Let's simulate a real handoff. Each person has a completed document.

1. Package your document (File > Package)
2. Export PDF/X-4
3. Create a spec sheet
4. Run the [Preflight Checklist](../../checklists/preflight-checklist.md)
5. Verify the PDF in Acrobat Output Preview
6. Save everything into one folder named: `[yourname]_handoff_package`

We'll swap packages and play 'the printer.' Review your partner's package and list any issues."

---

## Homework

Complete the **[Printer-Ready Art Book Project](../../projects/project-art-book.md)**. Order a physical proof and document the results.

**Next:** [Stage 5: Professional Refinement](../../curriculum/stage-5-professional-refinement.md)
