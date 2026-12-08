# Iqbal Qureshi — Cinematic Portfolio Introduction

A standalone, full-screen portfolio **introduction**: atmospheric midnight backdrop, metallic rings and
glass panels, drawn light ribbons, a masked character-by-character name reveal with a light sweep,
and a cursor-responsive glow. Built with React, Vite and Framer Motion. No backend, no paid APIs.

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Changes hot-reload.

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

`dist/` is plain static files and can be hosted on any static host.

## Project structure

```
src/
  App.jsx                 Scene composition, replay logic
  hooks.js                useReducedMotion, usePointer (mouse/touch + idle drift)
  timing.js               Shared timing constants for the sequence
  styles.css              Design tokens and layout
  components/
    Ribbons.jsx           SVG light ribbons
    GlassObjects.jsx      3D metallic rings and glass panels
    CursorGlow.jsx        Pointer-following light
    NameReveal.jsx        Masked name reveal and light sweep
```

## Behaviour notes

- **Replay**: a Replay button appears when the sequence has finished. It remounts the scene, so every
  animation restarts from the beginning.
- **Reduced motion**: when the OS/browser sets `prefers-reduced-motion: reduce`, the intro becomes a
  short fade-in. Ribbons are not drawn or drifted, objects stay still, the name appears without
  movement or blur, the light sweep is removed, and the cursor glow no longer moves.
- **Touch**: pointer events cover touch. When idle (including on touch screens) the lighting drifts
  slowly by itself. Smaller screens show fewer decorative objects and stack the name on two lines.
- **Accessibility**: the heading is exposed as "Iqbal Qureshi" to assistive tech; decorative layers are
  hidden from it; the Replay button is keyboard-focusable and has a visible focus ring.
- **Fonts**: Sora loads from Google Fonts; a system sans-serif is used if it cannot load.

## Design tokens

Midnight Navy `#080D19` · Deep Black `#05070B` · Metallic White `#F3F5F8` · Electric Blue `#6DAEFF` · Soft Violet `#9B8CFF`
