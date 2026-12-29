# DESIGN.md

Design Read: Editorial fullstack engineer portfolio for recruiters, competition judges, and collaborators, in a tactile dark-slate engineering studio style.
Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

## Palette (R-29: 2 neutral surfaces + 1 cobalt accent)
- Canvas: `#0B0F14` (deep carbon slate)
- Surface 1: `#121923` (editorial plates and interactive panels)
- Surface 2: `#182230` (hover tonal lift)
- Ink Primary: `#F1F5F9` (17.54:1 on canvas)
- Ink Secondary: `#A6B4C8` (9.14:1 on canvas)
- Ink Muted: `#8294AC` (6.21:1 on canvas, 5.70:1 on surface 1)
- Accent Solid: `#2563EB` with `#FFFFFF` text (5.17:1) and hover `#1D4ED8` (6.70:1)
- Accent Text/Highlight: `#60A5FA` (7.56:1 on canvas, 6.95:1 on surface 1)

Reason: Dark slate continues the cobalt primary blue from the Day 22 portfolio while giving high-contrast separation to bright project screenshots and supporting 3D depth planes.

## Typography (R-06)
- Display: `Bricolage Grotesque` (expressive geometric-humanist display face with clear character for headings and brand wordmark)
- Body: `Plus Jakarta Sans` (clean legibility for Indonesian and English prose)
- Technical Index: `IBM Plex Mono` (restricted to project indices, years, and certificate serial numbers)

## Layout Rhythm (R-05, R-14)
- Asymmetric hero stage with real portrait and mouse/scroll-reactive 3D architectural planes
- Ruled editorial profile ledger (no identical card box grid)
- Alternating asymmetric project case-study plates (Navika left-image split, Salur.AI reversed split, Evacu8 full-width top plate) plus Figma workflow strip
- Tabbed fullstack stack index with animated underline indicator
- Podium awards split + filterable certificate ledger with Escape-closable lightbox modal
- Working contact form wired to the existing Day 22 Google Apps Script endpoint
- Single-band grounded footer

## Motion Choreography (R-19, R-39)
- Full-viewport living 3D canvas backdrop (`Scene3DBackground`): nested counter-rotating icosahedron and octahedron, tilted orbital rings, and a Z-depth starfield driven by real-time rotation, mouse parallax, and scroll camera depth
- Accessible Pause/Play control (`3D Aktif` / `3D Jeda`) in header and mobile menu; honors `prefers-reduced-motion: reduce`
- Deep multi-layer CSS 3D hero stage (`preserve-3d` with rear depth frame, vivid full-color almamater & trophy portrait, floating `translateZ` milestone plaques, and gentle idle sway)
- GSAP `ScrollTrigger` 3D perspective entrances (`rotateX`) and scroll-linked parallax on project imagery
- Pointer-reactive magnetic pull and directional sheen on primary CTA buttons
