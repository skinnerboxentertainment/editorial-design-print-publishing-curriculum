# Lesson 2.1: Document Setup & Interface

**Duration:** 90 minutes
**Format:** Live demo with guided hands-on practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Open InDesign and identify the key panels
- Create a new document with correct print settings
- Set margins, columns, and bleed
- Save and organize files for a publication project

---

## Materials Needed

- InDesign installed and open on all machines
- Projector for teacher demonstration
- [Document Setup Checklist](../../checklists/document-setup-checklist.md)
- [Stage 2 Curriculum](../../curriculum/stage-2-indesign-mechanics.md)

---

## Teacher Script

### Introduction (5 minutes)

"InDesign is the industry standard for editorial layout. It's not Photoshop for text — it's a specialized tool built to handle page after page of structured content. Once you understand its logic, it will never fight you.

The key difference between InDesign and Word: **InDesign gives you absolute control over every pixel**. That's powerful, but it means you need to learn the right way to set up your documents. Let's start."

### Part 1: The InDesign Interface (15 minutes)

"Open InDesign. Don't create a document yet — just look at what's on screen.

**(Point to each as you name it)**

**The Menu Bar** — File, Edit, Layout, Type, Object, Table, View, Window, Help. Most of what we do will be through keyboard shortcuts, but the menus are where you discover features.

**The Tools Panel** (left side) — Selection tool (black arrow), Direct Selection tool (white arrow), Type tool (T), Frame tools (rectangle, ellipse, polygon). These are your primary instruments.

**The Control Panel** (top) — Context-sensitive. It changes based on what you've selected. When text is selected, it shows type controls. When an image frame is selected, it shows scaling and fitting options.

**The Panels** (right side) — Pages, Layers, Swatches, Paragraph/Character Styles. You'll live in these panels. If a panel is missing, go to Window menu and find it.

**The Pasteboard** — The gray area around your page. This is your workbench. You can place elements here temporarily while you decide where they go.

**Important:** Customize your workspace. Go to Window > Workspace > Typography. This arranges the panels for editorial work."

**Activity:** Have students open InDesign. Walk through each interface element together. Ask them to hover over each tool and read its name. "Call out the keyboard shortcut for each tool as you hover."

### Part 2: Creating Your First Document (20 minutes)

"Now let's create a real document. Go to File > New > Document.

**(Project your screen. Students follow along.)**

I'm setting up for a magazine. Here are my settings:

- **Intent:** Print
- **Number of Pages:** 16
- **Facing Pages:** CHECKED (this is essential for magazines and books)
- **Page Size:** Letter — 8.5 x 11 inches
- **Columns:** 3
- **Margins:** Top 0.5, Bottom 0.5, Inside 0.75, Outside 0.5
  - Notice: Inside margin is wider. Why? Because the binding eats into that space.
- **Bleed:** 0.125 inches all sides
  - This is the standard. Some printers ask for 0.125in, some ask for 3mm. Always check.
- **Slug:** Leave at 0. Slug is for production notes — we'll add it later if needed.

Now click **Create**.

You should have a 16-page document with facing pages. Page 1 is on the right. Page 2 is on the left. This is how printed publications work."

**Demonstration:** Create the document together. Walk through each setting. Explain why each value is what it is.

### Part 3: Setting Up Guides and Grids (20 minutes)

"Now we need guides to work with. Go to Layout > Create Guides.

- **Columns:** 3
- **Gutter:** 0.1667 inches (1 pica)
- **Fit to:** Margins

This creates blue guide lines inside your margins.

Now, the **Baseline Grid**. Go to Edit > Preferences > Grids (Windows) or InDesign > Preferences > Grids (Mac).

- **Start:** 0.5 inches (aligned with top margin)
- **Increment Every:** 12 points (matching our body text leading)
- **Color:** Light blue

Go to View > Grids & Guides > Show Baseline Grid. You'll see horizontal lines running across the page. This is what keeps text aligned across columns — essential for facing pages."

**Activity:** Students create the guides and baseline grid. Walk around and verify everyone has the right settings.

### Part 4: Saving and Organization (10 minutes)

"Before we do anything else — save. File > Save As.

Name your file: `yourname-magazine-v1.indd`

Create a project folder structure:

```
your-project/
├── yourname-magazine-v1.indd
├── links/          (images go here)
├── fonts/          (any fonts you install)
└── exports/        (PDFs and final output)
```

This structure will save you hours of headache later when you need to package files for a printer."

### Part 5: Troubleshooting and Q&A (10 minutes)

**Common Issues and Fixes:**

| Symptom | Fix |
|---|---|
| Can't see panels | Window > Workspace > Reset Typography |
| Guides won't show | View > Grids & Guides > Show Guides |
| Page count wrong | Layout > Pages > Add/Remove pages |
| Units are in picas, not inches | Edit > Preferences > Units & Increments |

"Any questions?"

---

## Key Vocabulary

| Term | Definition |
|---|---|
| [Facing Pages](../../glossary/README.md#f) | Layout where left/right pages mirror each other |
| [Bleed](../../glossary/README.md#b) | Area beyond trim edge for full-bleed printing |
| [Baseline Grid](../../glossary/README.md#b) | Horizontal grid for text alignment |
| [Pasteboard](../../glossary/README.md#p) | Work area around the page |
| [Parent Page](../../glossary/README.md#p) | Template page for recurring elements |

---

## Homework

Set up a new document from scratch without looking at your notes. Use the [Document Setup Checklist](../../checklists/document-setup-checklist.md) to verify every setting.

**Next:** [Lesson 2.2](lesson-2-2-paragraph-styles.md) — we'll make text beautiful with styles.
