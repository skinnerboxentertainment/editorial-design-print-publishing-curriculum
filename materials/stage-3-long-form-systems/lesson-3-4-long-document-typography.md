# Lesson 3.4: Long-Document Typography & Consistency

**Duration:** 90 minutes
**Format:** Lecture and demo

---

## Learning Objectives

By the end of this session, students will be able to:
- Manage typographic consistency across hundreds of pages
- Use keep options to control widows and orphans
- Set up master running headers with dynamic content
- Use conditional text for different versions

---

## Materials Needed

- InDesign (completed multi-chapter document)
- [Typography Checklist](../../checklists/typography-checklist.md)
- References: [Detail in Typography](../bibliography/typography-core.md)

---

## Teacher Script

### Introduction (5 minutes)

"A short document hides typographic problems. A long document amplifies them. If your body text has a loose line on page 3, no one notices. If every page has inconsistent spacing, readers feel it.

This lesson is about **systems thinking** — designing typographic rules that work at scale."

### Part 1: Keep Options (20 minutes)

"Keep options control how paragraphs break across pages. They prevent widows, orphans, and bad breaks.

Select a paragraph style. Go to Keep Options.

**Keep with Previous:** If checked, the paragraph won't separate from the previous paragraph. Use on headings to keep them with their body text.

**Keep with Next: 2 lines** — keeps the heading with at least 2 lines of the next paragraph. This prevents a heading at the bottom of a page with its text at the top of the next page.

**Keep Lines Together:**
- All Lines in Paragraph — no break within the paragraph. Use for short text.
- At Start/End of Paragraph: 2 lines minimum. This is the standard — never leave one line of a paragraph alone at the top or bottom of a page.

**Start Paragraph:** Next Column, Next Page, Next Odd Page. This is how you force chapter starts on right-hand pages.

Set these on your heading styles now:
- Headline 1: Keep with Next 3 lines, Start Paragraph: Next Odd Page
- Headline 2: Keep with Next 2 lines
- Body Text: Keep lines together, 2 lines minimum at start and end"

**Demonstration:** Show a heading orphaned at page bottom. Apply keep options. Show how the heading moves with its content.

### Part 2: Running Headers with Dynamic Content (20 minutes)

"Running headers change based on the section. InDesign can make them dynamic.

In your parent page, create a text frame for the running header.

Type > Text Variables > Insert Variable > Running Header (Paragraph Style).

Choose **Character Style** of the paragraph that should drive the header — usually Headline 1.

Now the header automatically displays the current chapter title.

For chapter-number variables: Type > Text Variables > Define. Create a new variable that inserts the first heading's number.

**Left page vs. Right page:** On the left parent, show the book title. On the right parent, show the chapter title. Readers expect this pattern."

**Demonstration:** Set up dynamic running headers. Show them changing as you flip through the document.

### Part 3: Conditional Text (15 minutes)

"Conditional text lets you create different versions of a document from one file. For example: a teacher edition with notes that don't print in the student edition.

Window > Type & Tables > Conditional Text.

Define conditions: 'Teacher Note', 'Student Version', 'Print Only', 'Digital Only'.

Select text. Apply a condition.

To show/hide: Conditional Text panel > Set Visibility.

Export PDF with different conditions visible for different audiences."

**Demonstration:** Create 2 conditions. Show text appearing/disappearing.

### Part 4: The Consistency Check (15 minutes)

"Before finalizing a long document, run through this checklist:

- [ ] Do all chapters have the same body text style applied?
- [ ] Are keep options set on all heading levels?
- [ ] Do running headers update correctly across all sections?
- [ ] Are footnotes and endnotes styled consistently?
- [ ] Is the baseline grid aligned throughout?
- [ ] Do facing pages have matching text alignment?
- [ ] Are widows and orphans corrected throughout?

Use the [Typography Checklist](../../checklists/typography-checklist.md) as your guide.

**The print test:** Print one spread from three different chapters. Compare them. If they look different, find and fix the inconsistency."

### Student Activity (15 minutes)

"Apply what we've covered:

1. Set keep options on all heading and body styles
2. Set up dynamic running headers on your parent pages
3. Check 10 random pages for typographic consistency
4. Fix any issues found"

---

## Homework

Complete the **[64-Page Manual Project](../../projects/project-long-form-manual.md)**. Use the Typography Checklist to verify every page before submission.

**Next:** [Stage 4: Print Production](../../curriculum/stage-4-print-production.md)
