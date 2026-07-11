# Lesson 2.2: Paragraph Styles & Text Formatting

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Create and apply paragraph styles
- Create and apply character styles
- Set up nested and GREP styles for automation
- Use optical margin alignment

---

## Materials Needed

- InDesign (document from Lesson 2.1)
- Sample text file (supplied or Lorem Ipsum)
- [Typography Checklist](../../checklists/typography-checklist.md)
- [Lesson 1.1 materials](../../materials/stage-1-visual-foundations/lesson-1-1-understanding-typography.md)

---

## Teacher Script

### Introduction (5 minutes)

"Styles are the single most important feature in InDesign. If you learn nothing else from this course, learn styles. A document without styles is chaos. A document with styles is a system.

A **paragraph style** controls everything about a paragraph: font, size, leading, indents, spacing before/after, hyphenation, and more. A **character style** controls selected text within a paragraph: bold, italic, color, superscript.

The rule: **never format text directly. Always use a style.** "

### Part 1: Creating Paragraph Styles (25 minutes)

"Open the Paragraph Styles panel. Window > Styles > Paragraph Styles.

You'll see [Basic Paragraph] — that's InDesign's default. We'll create our own.

Click the **Create New Style** button at the bottom of the panel.

Double-click the new style to edit it.

Name it: **Body Text**

Now configure these settings:

**(Work through each setting, explaining as you go)**

- **General:** Give it a meaningful name
- **Basic Character Formats:**
  - Font Family: Garamond (or any readable serif)
  - Font Style: Regular
  - Size: 11pt
  - Leading: 14pt (auto is often too tight)
- **Indents and Spacing:**
  - Alignment: Left
  - First Line Indent: 0.1667 inches (one em space)
  - Space Before: 0
  - Space After: 0.0833 inches (half a line)
- **Hyphenation:** Check it. Set to 2 consecutive, 3-letter minimum.

Now create a second style called **Body First Paragraph** — base it on Body Text, but turn off the first-line indent. The first paragraph after a heading shouldn't be indented.

Create a third style: **Headline 1**. 24pt, bold, sans-serif, space before 0, space after 12pt."

**Demonstration:** Type or paste text into a text frame. Apply Body Text. Show how the entire paragraph changes instantly. Apply Headline 1 to a heading.

### Part 2: Character Styles (15 minutes)

"Character styles format text within a paragraph. For example: the first few words of an article in bold and small caps.

Open Character Styles panel. Create New Style.

Name: **Drop Cap**

Settings: Font Style Bold, Size 14pt, Color dark red.

Now apply it: select the first three words of your article, click Drop Cap. Only those words change. The rest of the paragraph stays in Body Text."

**Demonstration:** Show the difference between paragraph style (whole paragraph) and character style (selected text).

### Part 3: Nested and GREP Styles (20 minutes)

"Here's where it gets powerful. **Nested styles** automatically apply character styles based on text position.

For example: every pull quote in our magazine should start with a bold, red word.

1. Edit your Body Text style
2. Go to **Drop Caps and Nested Styles**
3. Click **New Nested Style**
4. Choose your character style, set it to 'through 1 Words'
5. Repeat as needed for the second drop style

Now every paragraph in Body Text automatically gets the first word formatted. No manual work.

**GREP styles** go further — they apply character formatting based on pattern matching. For example: automatically format every email address in blue.

GREP is advanced. For now, just know it exists. You'll grow into it."

**Demonstration:** Set up a simple nested style. Show how text changes automatically as you type.

### Part 4: Optical Margin Alignment (10 minutes)

"This is a hallmark of professional typography. Go to Type > Story. Check **Optical Margin Alignment**.

Look at your text — the punctuation at the beginning and end of lines now hangs slightly outside the margin. The text edge looks perfectly straight. This is what separates amateur from professional typesetting.

Set it to 11pt (your body text size). InDesign will use this size to calculate how far to hang the punctuation."

### Student Activity (15 minutes)

"Now take 15 minutes to:

1. Create at least 5 paragraph styles: Headline 1, Headline 2, Body Text, Body First Paragraph, Caption
2. Create 2 character styles: Emphasis (italic), Link (blue underline)
3. Apply styles to your sample text
4. Turn on optical margin alignment

When you're done, your document should look fully formatted with zero direct formatting."

---

## Homework

Review the [Typography Checklist](../../checklists/typography-checklist.md). Check off every item you understand. Bring questions to the next session.

**Next:** [Lesson 2.3](lesson-2-3-parent-pages.md) — parent pages, the key to efficient multi-page layouts.
