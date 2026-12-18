---
name: Barros Builds
description: The studio site as a consignment note. A client fills in the consignee box; the carrier's record shows what already shipped.
colors:
  paper-white: "#fbfbf8"
  canary-copy: "#f6e04b"
  pink-copy: "#f7cdd6"
  form-red: "#d2302c"
  label-red: "#a3201a"
  carbon-blue: "#1d2b8f"
  carbon-blue-deep: "#142070"
  ink: "#141414"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 72px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 88"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 52px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 90"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 32px)"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 92"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 115"
  stamp:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(26px, 3vw, 40px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 70"
rounded:
  none: "0px"
spacing:
  gap: "clamp(12px, 2vw, 28px)"
  pad: "clamp(16px, 2.4vw, 32px)"
  rail: "104px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "16px 26px"
  button-primary-hover:
    backgroundColor: "{colors.carbon-blue-deep}"
  field-input:
    textColor: "{colors.carbon-blue}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "6px 0 8px"
  stamp:
    textColor: "{colors.form-red}"
    typography: "{typography.stamp}"
    padding: "10px 22px 8px"
---

# Design System: Barros Builds

## Overview

**Creative North Star: "The Consignment Note"**

The site is a multi-part shipping form, not a page about a builder. Every section is one carbon copy of the same document: a white original, a canary copy, a pink copy. Form furniture (box numbers, field labels, rules) is printed in red line ink; everything a person "filled in" (headlines, answers, inputs, links) is carbon blue. A visitor reads the sender box, fills in the consignee box, and checks the carrier's record of what already shipped.

It refuses the freelancer default (headline, three cards, a blue button) and the developer-portfolio costume (dark ground, monospace, terminal motifs). Confirmed rejections from the brief: slick agency polish and developer-portfolio cliché.

**Key Characteristics:**
- Paper colours own whole sections; there is no neutral page chrome around them.
- Numbered boxes with a side rail (number and printed label) structure every section.
- One authored motion: a rubber stamp pressing down.
- Flat: hairline rules and paper colour, no shadows, no rounded corners.

## Colors

Three paper copies, one printed ink, one carbon ink, one black.

### Primary
- **Carbon Blue** (#1d2b8f): everything filled in: display and headline type, form input text, link text, the primary button fill, focus rings, text selection.

### Secondary
- **Form Red** (#d2302c): printed form lines (box borders, field underlines, link underlines) and stamps on white paper. Large text and lines only.
- **Label Red** (#a3201a): printed small text (box labels, field labels, table headers, error messages) and stamps on canary or pink paper. Passes 4.5:1 on all three papers.

### Neutral
- **Paper White** (#fbfbf8): the original copy; first and last sections, dockets.
- **Canary Copy** (#f6e04b): the second copy and the page ground between sheets.
- **Pink Copy** (#f7cdd6): the third copy (manifest). Kept pale so Label Red passes on it.
- **Ink** (#141414): body copy.

### Named Rules
**The Printed vs Filled Rule.** Red is what the form printed; blue is what a person wrote. Never set filled content in red or printed labels in blue.

**The Label Red Rule.** Small red text is always Label Red (#a3201a). Form Red (#d2302c) is for lines, stamps on white and text of 24px and up.

## Typography

**Display / Body / Label Fonts:** Archivo (variable, wdth 62–125) with system-ui fallback, self-hosted through next/font. One family carries every voice by width: narrow and heavy for stamps, near-normal for filled text, expanded caps for printed labels.

### Hierarchy
- **Display** (800, clamp(40px, 5vw, 72px), 0.95, -0.03em, wdth 88): the single h1 in box 1.
- **Headline** (800, clamp(30px, 3.6vw, 52px), 1.0, -0.02em, wdth 90): section h2s.
- **Title** (800, clamp(24px, 2.2vw, 32px), 1.05, wdth 92): docket names.
- **Body** (400, 17px, 1.55, max 62ch): running copy; lede 18–21px.
- **Label** (700, 11–12px, uppercase, 0.08em, wdth 115): box rails, field labels, table headers, docket field names.
- **Stamp** (900, clamp(26px, 3vw, 40px), uppercase, wdth 70): stamps; 15px inside the manifest.

## Layout

Sheets max 1360px wide, centred on the canary ground with `gap` between them. Each sheet is a 12-column grid of numbered boxes (spans 7/5 for sender and consignee, 12 for full-width boxes). Every box is a two-column grid: a 104px rail (48px under 560px) holding number and label, then the body with `pad` padding. Below 900px all spans collapse to 12 and dockets and record stack to one column; below 700px the manifest table becomes stacked labels; below 560px rail labels set vertically and the header shows a "Send a brief" jump in place of the section nav.

## Elevation & Depth

No shadows. Depth comes only from paper colour changes between sheets and from rule weight: 2px sheet borders, 1–1.5px box and field rules, 3px on focus or error. Stamps use `mix-blend-mode: multiply` so they read as ink on the paper beneath.

## Shapes

Square corners everywhere (`rounded.none`). Rectangular boxes, hairline rules, underlined fields. The only angle is the stamp's rotation (-7deg, -5deg in the manifest).

## Components

**Numbered Box.** The structural unit: rail (number 26px/800, label in Label style) beside a body. Labels sit beside headings, never above them.

**Primary Button.** Carbon Blue fill, Paper White text, 19px/800, 16px 26px, square. Hover Carbon Blue Deep; disabled 55% opacity; focus a 3px Carbon Blue outline offset 3px.

**Field.** Label in Label style above a borderless input with a 1.5px Form Red underline; filled text Carbon Blue 20px/600; caret Form Red. Focus: 3px Carbon Blue underline. Error: 3px Label Red underline and a Label Red message naming the fix.

**Stamp (signature).** Bordered, rotated, uppercase narrow-heavy type in Form Red (Label Red on canary or pink; Carbon Blue for "In transit"). Always visible; when it first scrolls into view it presses once (scale 1.35 → 0.96 → 1, 340ms, ease-out), skipped under reduced motion.

**Docket.** White card on canary: header with title and date, then a definition grid (92px label column) of Problem, Built, Shipped, then an "Open" link.

**Manifest.** A data table of all products with identical fields (Nº, Product, Contents, Dispatched, Status stamp); stacked labels on narrow screens.

**Links.** Carbon Blue text with a 1.5px Form Red underline offset 4px; 3px underline on hover.

## Do's and Don'ts

### Do:
- **Do** give each section a whole paper colour (#fbfbf8, #f6e04b or #f7cdd6) and a numbered box rail.
- **Do** set every filled-in value in Carbon Blue (#1d2b8f) and every printed label in Label Red (#a3201a).
- **Do** keep stamps visible by default; motion only presses them.
- **Do** keep product facts in `lib/products.ts` and render counts from it, so stamps and copy cannot disagree.

### Don't:
- **Don't** put a small label above a heading; labels live in the side rail.
- **Don't** add shadows, rounded corners, gradients or glass.
- **Don't** use monospace or terminal motifs as a "technical" look.
- **Don't** add a second animation; the stamp press is the only motion.
