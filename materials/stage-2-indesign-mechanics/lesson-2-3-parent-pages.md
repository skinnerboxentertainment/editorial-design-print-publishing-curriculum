# Lesson 2.3: Parent Pages, Grids & Guides

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Create and apply parent pages (formerly master pages)
- Set up recurring elements (folios, headers, page numbers)
- Override parent items on specific pages
- Organize a multi-page publication with multiple parent pages

---

## Materials Needed

- InDesign (16-page document from previous lessons)
- [Document Setup Checklist](../../checklists/document-setup-checklist.md)

---

## Teacher Script

### Introduction (5 minutes)

"Parent pages are templates. Anything you put on a parent page appears on every page that parent is applied to. This is how you add page numbers, running headers, background elements, and grid guides once — and have them repeat across 200 pages.

Parent pages used to be called 'master pages.' Adobe changed the name to be more inclusive. The functionality is the same."

### Part 1: Understanding the Pages Panel (10 minutes)

"Open Window > Pages.

The top section shows parent pages. The bottom section shows document pages.

By default, you have:
- **[None]** — blank parent
- **A-Parent** — applied to all 16 pages

A-Parent is applied to both left and right pages. You can see this because thumbnails show 'A' on each page.

Double-click A-Parent. You're now editing the template, not the document pages."

### Part 2: Adding Page Numbers (15 minutes)

"On A-Parent, draw a small text frame in the bottom-left corner of the left page, and bottom-right corner of the right page.

Type > Insert Special Character > Markers > Current Page Number

You'll see 'A' appear. That's the parent page prefix — it shows 'A' on the parent, but the actual page number on document pages.

Style the page number: 9pt, regular weight, aligned to the outer edge.

Add a thin rule above it: draw a line the width of the column, 0.5pt, positioned just above the page number.

Now go to page 4 of your document. See the page number? 4. Try page 8. 8. Magic."

**Demonstration:** Show page numbers appearing on every page. Flip through pages 1-16 to demonstrate.

### Part 3: Running Headers (15 minutes)

"A running header tells the reader what section they're in. Typically: publication name on the left page, section or article title on the right page.

Still on A-Parent:

Draw a text frame at the top of each page, aligned to the margin.

Left page: type your publication name. Style it: 8pt, uppercase, tracking 100.

Right page: we'll manually type 'Section Title' for now. In advanced workflows, this pulls from paragraph styles automatically.

Add a thin rule below the header, separating it from the content area.

Now every page has headers and folios. One edit on the parent updates all 16 pages."

### Part 4: Multiple Parent Pages (20 minutes)

"One size doesn't fit all. A magazine needs different templates for:
- Regular content pages
- Feature opening spreads
- Contents page
- Cover

Create a new parent: Right-click in the parent section > New Parent.

Base on: A-Parent (inherits everything from A-Parent)
Name: B-Feature Opening

On B-Feature Opening:
- Remove the running header
- Make the folio larger and bolder
- Add a colored rectangle at the top for the feature title

Apply B-Feature Opening to pages 6-7 (where your feature starts):
- Select pages 6-7 in the Pages panel
- Right-click > Apply Parent > B-Feature Opening

Now pages 6-7 look different from the rest, but the folios are still consistent."

**Demonstration:** Show the before/after of applying a different parent.

### Student Activity (25 minutes)

"Now create:

1. **A-Parent** — regular content pages with folio, rule, and running header
2. **B-Contents** — contents page layout with wider margins
3. **C-Feature** — feature opening with no header, dramatic folio

Apply them to appropriate pages in your 16-page magazine:
- Pages 2-3: B-Contents
- Pages 6-7: C-Feature
- All others: A-Parent

Verify: flip through all pages and check that headers, folios, and backgrounds are correct."

---

## Homework

Create a parent page system for your 16-page magazine. Include at least 3 different parent templates.

**Next:** [Lesson 2.4](lesson-2-4-text-and-images.md) — placing text and images in your layout.
