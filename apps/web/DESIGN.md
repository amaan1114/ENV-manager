---
name: Keynest
description: Logo gold on near-black, with grid, boxes and motion
colors:
  bg: "#07060b"
  surface: "#100f15"
  raised: "#191820"
  border: "#26252e"
  text: "#f3f3f5"
  muted: "#9a99a3"
  accent: "#fdbb1b"
  accent-ink: "#1d1400"
  danger: "#f48181"
typography:
  display: { fontFamily: "Figtree", fontSize: "4.75rem", fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.035em" }
  body: { fontFamily: "Figtree", fontSize: "0.9375rem", lineHeight: 1.6 }
  code: { fontFamily: "Geist Mono", fontSize: "0.86em" }
rounded:
  md: "10px"
  lg: "14px"
components:
  button-primary: { backgroundColor: "{colors.accent}", textColor: "{colors.accent-ink}", rounded: "{rounded.md}" }
---

# Design System: Keynest

## Overview
Near-black ground, one gold accent taken from the logo's key, off-white type, visible grid lines, full-width layout with one shared side gutter, section lines with crosses, boxed grids and boxes that move. The primary button is gold. The user rejected a violet and gold "switchboard" look as too busy.

## Colors
Neutrals plus logo gold for actions, highlights and motion. Red is for destructive actions and errors. The user chose logo gold after rejecting violet with gold, plain black and white, and emerald.

## Typography
Figtree for text, Geist Mono for keys and code.

## Motion
Easing `cubic-bezier(0.22, 1, 0.36, 1)`. Entrance rise, headline decrypt, cursor spotlight, secret ticker, scroll reveals, the seam sweep, the encryption line, dialog pop, drawer slide. All off under reduced motion.

## Components
- **Seam demo:** draggable before and after of a sample .env and its stored form.
- **Boxes:** grids share one 1px border; app lists, tables and counts sit in bordered boxes.

## Do's and Don'ts
- **Do** claim only what the backend does.
- **Don't** add a second accent colour, colour gradients, glows or glass.
