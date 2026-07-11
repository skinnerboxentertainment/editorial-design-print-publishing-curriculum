# Lesson 4.2: Color Management Deep Dive

**Duration:** 90 minutes
**Format:** Lecture and hands-on demo

---

## Learning Objectives

By the end of this session, students will be able to:
- Configure InDesign color settings for print
- Assign and convert ICC profiles correctly
- Soft-proof CMYK output on screen
- Manage RGB vs. CMYK workflow decisions
- Check TAC (Total Area Coverage)

---

## Materials Needed

- InDesign + Photoshop + Acrobat Pro
- ICC profiles (download FOGRA39, GRACoL, US Web Coated SWOP)
- [Color Management Guide](../../production-guides/color-management.md)

---

## Teacher Script

### Introduction (5 minutes)

"Color is where most print projects fail. The screen shows you something beautiful. The printer delivers something muddy. This isn't the printer's fault — it's a mismatch between how screens and paper show color.

The solution is **color management** — a system that translates color between devices so what you see is closer to what you get."

### Part 1: How Color Works in Print (15 minutes)

"Screens use **RGB** — Red, Green, Blue. Additive color. Start with black, add light to make colors.

Print uses **CMYK** — Cyan, Magenta, Yellow, Key (Black). Subtractive color. Start with white paper, add ink to make colors.

RGB has a wider gamut (range of colors) than CMYK. Some RGB colors simply can't print — they're 'out of gamut.'

This is the most important thing to understand: **you are designing for a smaller color space**. Bright neon greens, electric blues, and saturated purples on your screen won't look the same on paper.

**ICC profiles** describe the color behavior of specific devices. Your monitor has a profile. Your printer's paper/ink combination has a profile. Color management translates between them."

**Demonstration:** Open an RGB image in Photoshop. Use View > Gamut Warning. Show the gray areas — those colors won't print.

### Part 2: Setting Up InDesign Color (20 minutes)

"Edit > Color Settings.

Your settings should be:
- Working Spaces: RGB: sRGB IEC61966-2.1
- CMYK: U.S. Web Coated (SWOP) v2 OR your printer's recommended profile
- Color Management Policy: Preserve Embedded Profiles
- Intent: Relative Colorimetric

Save as: 'Print Production' and share with your team.

Now let's talk **the two workflows**:

**Workflow A — Convert at End (RECOMMENDED)**
1. Design in RGB throughout InDesign
2. Place RGB images with embedded profiles
3. At export, convert to CMYK using the printer's profile

**Workflow B — Work in CMYK**
1. Convert all images to CMYK in Photoshop before placing
2. Set InDesign to CMYK from the start
3. No conversion at export

Workflow A gives you more flexibility. Workflow B gives you more control. For beginners, use Workflow A."

**Demonstration:** Set InDesign color settings. Show the difference between RGB and CMYK display.

### Part 3: Soft Proofing (15 minutes)

"Soft proofing simulates printed output on your screen. It's not perfect — your monitor needs calibration — but it's close.

View > Proof Setup > Custom:
- Device to Simulate: Your printer's profile
- Preserve Numbers: Unchecked (shows the CMYK conversion)
- Rendering Intent: Relative Colorimetric
- Simulate Paper Color: CHECK
- Simulate Black Ink: CHECK

Now your screen shows what the print will look like — including the warm tone of the paper and the lower contrast of ink on paper.

Toggle View > Proof Colors (Ctrl+Y / Cmd+Y) to compare the screen-optimized view with the print simulation."

**Demonstration:** Enable soft proof. Show how bright colors dull when simulating uncoated paper. Toggle on/off to show the difference.

### Part 4: TAC and Rich Black (20 minutes)

"**TAC** (Total Area Coverage) is the total percentage of all four CMYK inks at any point on the page.

A dark area might be C80 M70 Y50 K90 = 290% TAC.

Different printing conditions have different TAC limits:
- Coated paper: 300-340%
- Uncoated paper: 240-280%
- Newsprint: 200-220%

If your TAC exceeds the limit, your shadows fill in, details get lost, and the ink may not dry properly.

**Rich Black** vs. **100K Black**:
- Body text: 100K only (pure black). Rich black on small text makes it look thick and muddy.
- Large black areas: Rich black. 100K alone looks thin and gray. A typical rich black: C50 M40 Y30 K100.
- Use InDesign's Ink Manager to ensure rich black uses all four plates where needed.

Check TAC: In Acrobat, go to Print Production > Output Preview. Turn on 'Total Area Coverage.' The hottest areas show your TAC peak."

**Demonstration:** Create a swatch for rich black. Show TAC analysis in Acrobat. Compare 100K vs. rich black in Output Preview.

### Student Activity (20 minutes)

"1. Configure InDesign color settings for a specific printer
2. Enable soft proofing with that printer's profile
3. Find an image with out-of-gamut colors
4. Create a rich black swatch
5. Export a test page and check TAC in Acrobat"

---

## Homework

Read the printer's color management guide for your chosen POD platform. Note their ICC profile recommendations and color space preferences.

**Next:** [Lesson 4.3](lesson-4-3-pdf-x-export.md) — PDF/X standards and export.
