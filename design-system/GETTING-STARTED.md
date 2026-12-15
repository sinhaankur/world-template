# World Portfolio design system — getting started

## Look at it

- Open `showcase.html` in a browser: every component on one page, with a Day / Night switch.
- Open `starter.html`: the empty layout of a world (name tag, nav, side panel, floating buttons, Ride pill) ready for a 3D canvas.
- Each `components/<Name>/preview.html` opens on its own too; `components/<Name>/README.md` has its rules.
- `README.md` is the brand book: voice, colour, type, layout, motion, icons and the 3D world.

## Use it in a page

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">

<button class="w-btn w-btn--primary">Read my story</button>
```

- Colours, sizes, corners and shadows are CSS variables from `tokens.css`: `var(--coral)`, `var(--space-16)`, `var(--radius-panel)`, `var(--shadow-float)`.
- Components are plain HTML with `w-` classes. Copy the markup from a preview.
- Night theme: `<html data-theme="night">`.
- Fonts: `bundle.css` loads Nunito Sans and Caveat from Google Fonts; Avenir Next is used where the computer has it.

## Use it in React

Load React 18, then `components/bundle.js`. Components are on `window.World`:

```js
const { Button, Panel, Timeline } = window.World;
<Panel kicker="My story" title="My story" onClose={close}>…</Panel>
```

Props are listed in `components/index.d.ts`.

## Use it with Claude

- In a new design on claude.ai, pick **World Portfolio** as the design system.
- Or hand this folder to Claude Code and say "build this with the World Portfolio design system in ./World-Portfolio-Design-System".

## Add to it

- Colours and text styles: change them on the design system's page on claude.ai (it rewrites `tokens.json` and `tokens.css`), or edit both files here, keeping the names.
- A new component: a folder in `components/` with a `README.md` and a `preview.html`, its classes in `components/bundle.css` (prefix `w-`, token values only), and, for React, an entry in `bundle.js` and `index.d.ts`.
- The full rules are under "Adding to this system" in `README.md`.

## What's in the folder

| File | What |
| --- | --- |
| `README.md` | Brand book |
| `tokens.css` | Every token as a CSS variable, Day and Night, plus a class per text style |
| `tokens.json` | The same tokens as data, with a usage note on each |
| `components/bundle.css` | All component styles |
| `components/bundle.js` | React components (`window.World`) |
| `components/index.d.ts` | Component props |
| `components/<Name>/` | Preview and rules for each of the 29 components |
| `assets/Marks/` | World mark and the RV monogram |
| `assets/Icons/` | The Ride pill's play icon |
| `showcase.html`, `starter.html` | Try-it pages |
