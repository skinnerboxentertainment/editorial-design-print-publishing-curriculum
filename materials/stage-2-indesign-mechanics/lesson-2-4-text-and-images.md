# Lesson 2.4: Text Threading, Images & Layout

**Duration:** 90 minutes
**Format:** Live demo with guided practice

---

## Learning Objectives

By the end of this session, students will be able to:
- Thread text across multiple frames and pages
- Place and fit images within frames
- Work with text wrap and image placement
- Manage the Links panel

---

## Materials Needed

- InDesign (16-page document with parent pages)
- Sample article text (multiple pages worth)
- 5-8 sample images (JPG or TIFF)
- [Project: 16-Page Magazine](../../projects/project-magazine-16-pages.md)

---

## Teacher Script

### Introduction (5 minutes)

"Now we put real content in. Text and images are the reason publications exist. InDesign handles them differently than Word or PowerPoint — we work with **frames** that contain content, not loose elements on a page."

### Part 1: Placing and Threading Text (25 minutes)

"Go to File > Place, or Ctrl+D / Cmd+D. Select your article text file (.docx, .rtf, or .txt).

Click once on the page. The text appears in a single frame.

But your article is 4 pages long and the frame is only one page. See the red plus sign in the bottom-right corner? That's **overset text** — text that doesn't fit.

Click that red plus sign. Your cursor changes to a loaded text icon. Click on the next column or next page. The text flows there.

Continue clicking on pages until all text is placed. You've now **threaded** text across multiple frames.

Hold Shift when clicking the loaded text cursor, and InDesign will automatically add pages and frames for you.

Let's see the threads: View > Extras > Show Text Threads. Blue lines show the flow from frame to frame."

**Demonstration:** Place a long article. Show overset text. Thread it across 4 pages. Show the text threads.

### Part 2: Working with Images (20 minutes)

"Images in InDesign live inside **frames**. The frame is the container, the image is the content.

Draw a rectangle frame (F keyboard shortcut). File > Place, select an image. The image appears inside the frame.

But it's probably the wrong size. Here's the key:

- **Frame Fitting Options:** Right-click the image > Fitting. 'Fit Content to Frame' stretches the image. 'Fit Frame to Content' makes the frame match the image. 'Fill Frame Proportionally' is usually best for photos — it fills the frame without distortion, but may crop the edges.
- **Direct Selection Tool** (white arrow): Click the image content (not the frame). You can now move and scale the image inside the frame independently.

**Image resolution check:** Select the frame. Look at the Info panel (Window > Info). It shows **Effective PPI**. For print, this should be at least 300. If it's below 200, the image will look blurry in print."

**Demonstration:** Place 3 images. Show frame fitting options. Show how to move content inside a frame. Check effective PPI.

### Part 3: Text Wrap (15 minutes)

"Images need to interact with text. That's **text wrap**.

Select an image frame. Window > Text Wrap.

Options:
- **No Wrap** — text runs behind/over the image
- **Bounding Box** — text wraps around the frame rectangle
- **Object Shape** — text wraps around the image content itself
- **Jump** — text jumps over the image
- **Invert** — text wraps inside the frame

For editorial work, bounding box with a 1 pica (0.1667 inches) offset is standard. This gives the image breathing room.

The checkbox 'Wrap Options > Wrap to' lets you choose which sides wrap."

**Demonstration:** Place images with different text wrap settings. Show how text flows differently around each.

### Part 4: Links Panel (10 minutes)

"Window > Links. This panel shows every placed image in your document.

Critical information:
- **Status:** OK (linked), Modified (changed outside InDesign), Missing (moved or deleted)
- **Color Space:** RGB or CMYK
- **Effective PPI:** Print resolution

**Never embed images.** Always link them. Linked images keep your file small and update automatically when the source changes.

If an image shows 'Modified', right-click > Update Link. If it shows 'Missing', double-click to relink.

The Links panel is your best friend for preflight."

**Demonstration:** Open Links panel. Show OK, Modified, and Missing states. Show how to update and relink.

### Student Activity (15 minutes)

"In your 16-page magazine:

1. Place the provided article text across all content pages
2. Place 5-8 images throughout the document
3. Apply text wrap with 1 pica offset
4. Verify all links are OK in the Links panel
5. Check that effective PPI is above 250 for all images"

---

## Homework

Continue building your 16-page magazine. Aim to have all content placed and styled by the next session.

**Next:** [Lesson 2.5](lesson-2-5-preflight-export.md) — preflight, packaging, and PDF export.
