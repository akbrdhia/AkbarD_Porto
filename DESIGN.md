# Design

## Visual Theme
Motion Studio / Typographic Maximalism.

## Color Palette
- Background: #000000 (Pure Black)
- Foreground: #FFFFFF (Pure White)
- Accent: NONE — strict monochrome. No gold, no color accents (decided 2026-08: gold felt alien on the b/w system).

## Typography
- Font: Sora (Sans-serif)
- Headlines: 20vw+, weight 900, lowercase, intentional overflow.
- Measure: 65-75ch max for prose.

## Text Discipline (STRICT — no exceptions)
- No subtle text. Every visible string renders at full #FFFFFF on #000000. Always.
- ❌ Gray/muted text of any kind: zinc scale, opacity fades, dimmed tones. Hierarchy comes from SIZE and WEIGHT, never from color dimming.
- ❌ Filler micro-text: small mono labels, index numbers, captions, corner metadata that exist only to decorate or fill blank space.
- Blank space beats filler. If a slot has no real content, leave it EMPTY.
- If deleting a string loses nothing, delete it.

## Layout
- 60/40 Asymmetric grids.
- Left-anchored typography (no centered hero text).
- No rounded corners for 2026 components.

## Motion
- Lenis for smooth scroll.
- Framer Motion for exponential entrance reveals.
- GSAP for complex timelines.
- Staggered sequence for list/grid items (<400ms total budget).

## References
- North star: creative developer portfolio sites (awwwards/FWA circuit) — massive type, hard contrast, confident whitespace, zero decoration-for-decoration.
