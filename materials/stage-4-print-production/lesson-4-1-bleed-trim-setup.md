# Lesson 4.1: Bleed, Trim & Document Setup for Print

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Set up a document to any printer's exact trim and bleed spec
- Calculate safe margins for critical content
- Set up a document with multiple bleed requirements
- Read and interpret printer specification sheets

---

## Materials Needed

- InDesign
- [Document Setup Checklist](../../checklists/document-setup-checklist.md)
- [Printer Handoff Guide](../../production-guides/printer-handoff.md)
- IngramSpark, Lulu, or KDP spec sheets (PDFs)

---

## Teacher Script

### Introduction (5 minutes)

"Everything changes when you design for print. On screen, 0.125 inches is invisible. In print, it's the difference between a perfect book and a rejected file.

Three measurements matter more than any others:
1. **Trim** — where the paper gets cut
2. **Bleed** — what extends beyond the cut
3. **Safety** — what must stay inside the cut

If you get these wrong, nothing else matters."

### Part 1: Understanding Trim, Bleed, and Safety (20 minutes)

"Open the PDF of IngramSpark's File Creation Guide. Let's look at the diagram on page 3.

**Trim line** — the final size of your book. This is where the guillotine blade cuts. For a 6x9 book, the trim is 6x9 inches.

**Bleed edge** — 0.125 inches outside the trim. Any element that touches the edge of the page must extend to this line. This prevents white slivers when the blade cuts slightly off.

**Safety margin** — 0.25 inches inside the trim. Text and logos must stay inside this zone. The blade can shift up to 1/8 inch, and you don't want your page number or chapter title cut off.

Draw this out on the board:
```
| ← Safety (0.25in) | Trim | Bleed (0.125in) → |
| [Content zone...] | ✂ | [extends beyond] |
```

Never put critical content between the trim and safety line. Never stop a full-bleed image at the trim line."

**Demonstration:** Open an existing document. Show the difference between bleed, trim, and safety. Use guides to mark all three.

### Part 2: Setting Up a Printer-Specific Document (25 minutes)

"Let's set up a document for a specific printer. I'll use IngramSpark's specs for a 6x9 perfect-bound book.

File > New > Document:
- Intent: Print
- Page Size: 6 x 9 inches
- Bleed: 0.125 inches all sides
- Margins: Inside 0.75, Outside 0.5, Top 0.5, Bottom 0.5

Now let's add **safety guides**. Draw ruler guides (drag from the ruler) at:
- 0.25 inches from each trim edge
- These mark where text must stay within

Now let's talk **spine width**. For IngramSpark's paper, a book with 200 pages at 60lb paper has a spine of approximately:
- (200 / 2) × paper thickness (0.002 inches for 60lb) = 0.2 inches
- Always use the printer's spine calculator

The cover is a separate file that includes back cover + spine + front cover + bleed. Most printers provide a **cover template generator** — use it."

**Demonstration:** Create the document. Add safety guides. Show the printer's cover template. Show how to calculate spine width.

### Part 3: Printer Spec Sheet Reading (15 minutes)

"Every printer publishes a spec sheet. They all look different, but they all cover the same things. Let's read one together.

**(Project the spec sheet)**

Find:
- Trim size options
- Bleed requirement
- Safe zone requirement
- Accepted PDF/X standard
- Color space requirement
- Binding options and page-count minimums
- Paper types and weights
- Cover specs (separate file usually)

Circle each one. You need all of them before you start designing.

**The golden rule:** The spec sheet is your contract. Follow it exactly."

### Student Activity (25 minutes)

"1. Pick a printer from: IngramSpark, Lulu, Blurb, or Amazon KDP
2. Download their spec sheet
3. Create a new document matching those specs exactly
4. Add safety guides at the printer's recommended margins
5. Calculate the spine width for a 150-page book on their standard paper

Share: Which printer did you choose? What was the most surprising spec requirement?"

---

## Homework

Find the printer spec sheets for 3 different printers. Compare the bleed, margin, and PDF/X requirements. Note the differences.

**Next:** [Lesson 4.2](lesson-4-2-color-management.md) — color management for commercial printing.
