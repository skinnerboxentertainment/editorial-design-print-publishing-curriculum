# Lesson 3.1: Book Files & Section Management

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Create and manage InDesign Book files (.indb)
- Add, remove, and reorder chapter documents
- Synchronize styles across all chapters
- Set up automatic page numbering across chapters

---

## Materials Needed

- InDesign
- 3 chapter documents prepared (or create them during the session)
- [Book Files Documentation](https://helpx.adobe.com/indesign/desktop/create-and-organize-pages/create-and-manage-book-files/create-save-book-files.html)

---

## Teacher Script

### Introduction (5 minutes)

"So far we've worked with single documents. But real books, manuals, and reports are too large for one file. A 300-page book in one file is slow, crash-prone, and hard to collaborate on.

The solution is the **Book File** — an .indb file that acts as a conductor for multiple .indd chapter files. It synchronizes styles, manages page numbers, and coordinates output across all chapters."

### Part 1: Creating a Book File (20 minutes)

"File > New > Book. Name it `my-book.indb`.

The Book panel opens. It's empty.

Click the plus button (+) to add documents. Add your chapter files.

The Book panel shows:
- Chapter names
- Page ranges (calculated automatically)
- Status icons (OK, modified, missing)

Drag chapters to reorder them. The page ranges update automatically.

**Important:** The Book file doesn't contain the chapters — it references them. Keep all chapter files together in one folder.

Right-click any chapter > **Document Numbering Options**. Set:
- Automatic Page Numbering: Continue from previous document
- Section Prefix: Optional (Chapter 1, etc.)
- Style: 1, 2, 3 (Arabic)

Now your page numbers flow from chapter 1 through chapter 2, chapter 3, and so on — automatically."

**Demonstration:** Create a book file with 3 chapter documents. Show reordering, automatic page renumbering.

### Part 2: Synchronizing Styles (25 minutes)

"The biggest challenge with multi-chapter documents is consistency. Chapter 1 uses Garamond 11/14, but Chapter 2 somehow ended up with Times New Roman 10/12.

The Book panel fixes this.

First, designate one chapter as the **style source**. Click the box next to a chapter name — a style source icon appears.

Now, in the Book panel menu, choose **Synchronize Options**. Select what to sync:
- Paragraph Styles ✓
- Character Styles ✓
- Object Styles ✓
- Table Styles ✓
- Swatches ✓
- Parent Pages (be careful with this one)
- TOC Styles ✓

Click **Synchronize**. InDesign updates every chapter to match the style source.

**The rule:** Always edit styles in the style source chapter, then synchronize. Never edit styles in non-source chapters."

**Demonstration:** Create a style in chapter 1. Synchronize. Show that the style now exists in chapters 2 and 3.

### Part 3: Section Numbering (15 minutes)

"Books often have front matter (preface, table of contents) with Roman numerals, then body content with Arabic numbers.

To set this up:

In your Book panel, right-click the first chapter (front matter) > Document Numbering.

- Automatic Page Numbering: Begin at 1
- Style: i, ii, iii, iv (lowercase Roman)

Right-click your main content chapter > Document Numbering.
- Automatic Page Numbering: Continue from previous document
- Style: 1, 2, 3

Now your book has Roman numerals for front matter and Arabic for the main content.

You can also use **Section Prefixes**. For example: prefix 'A-' for appendix pages. Page A-1, A-2, etc."

### Student Activity (30 minutes)

"1. Create a new Book file
2. Add 3 chapter documents (you can use placeholder content)
3. Set up front matter with Roman numerals
4. Set up main content with Arabic numbers
5. Create 5 paragraph styles in the style source chapter
6. Synchronize all chapters
7. Verify that all chapters have the same styles"

---

## Homework

Create a Book file for your 64-page project. Set up at least 3 chapters with synchronized styles and correct section numbering.

**Next:** [Lesson 3.2](lesson-3-2-toc-indexes.md) — tables of contents and indexes.
