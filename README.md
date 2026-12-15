<div align="center">

# World Template

### A walkable, clay-style 3D portfolio you fill in with no code.

[**▶ Live demo**](https://sinhaankur.github.io/world-template/) &nbsp;·&nbsp; [**＋ Use this template**](https://github.com/sinhaankur/world-template/generate) &nbsp;·&nbsp; MIT

![A clay-toy isometric city — bridges, towers, a career ride along the street](docs/preview.png)

</div>

---

Five places joined by bridges. A pin for every job. Postcards for the places you
remember. A **career ride** that plays your route in the order it happened — and
an optional AI guide that answers from what you type in.

It's a warm, toy-like world you *walk* instead of scroll. On your first visit a
short **setup** walks you through it, and everything stays editable in an in-world
**Tweaks panel** — you never touch the code.

## Make it yours

1. Click **[Use this template](https://github.com/sinhaankur/world-template/generate)** to get your own copy (or download the ZIP).
2. Open `index.html` in a browser — keep `support.js`, `image-slot.js` and the `_ds` folder beside it.
3. Walk through the **four-step setup** (about you → your character → your places → your jobs), or skip it and fill in the **Tweaks** panel directly. The world rebuilds after a short pause when you change a place, a company, or the character.
4. On the last setup step press **Download my copy** to save *My World.dc.html* with your details built in and the setup turned off — ready to host. (This needs the page open from a web address, not a file on disk.)

> Needs an internet connection — the 3D engine, fonts and live weather load from the web.

### What you can set — no code

- **Profile** — name, headline, two about paragraphs, skills (comma separated), email, website, LinkedIn, résumé link, and extra facts for the AI guide. Open **About me** in the world to drop in a photo.
- **Character** — skin, hair colour, hair style, beard, jacket colour.
- **Place 1–5** — a ready-made city, one of **eleven city kits**, or a **Generic city** you describe (see below).
- **Job 1–6** — place, company, role, dates, description, link. Write projects as `Name: description; Name: description`. Set a job's place to **Not used** to remove it.
- **Postcard 1–5** — place, title, caption, and the story on the back.
- **Options** — AI guide, pets, people, world scale, companion, art **look**.

Jobs play in the career ride in order (Job 1 → Job 6). The world opens at the place of your last job.

## Any city, any position

Each of the five positions can hold:

- the **ready-made city** for that spot — Bangalore, Goa, Chennai, Dubai, Toronto;
- one of **eleven city kits**, in any position — Mumbai, Delhi, Hyderabad, Singapore, London, Paris, New York, San Francisco, Tokyo, Sydney, Berlin;
- or **any other city** — choose *Generic city*, type its name, then pick a style, two landmarks from a library of **26 shapes** (lattice tower, pagoda, suspension bridge, minaret, ferris wheel…), building colours and traffic.

In setup, **Match this city for me** picks those options from the city name for you (needs the same AI connection as the guide; otherwise choose by hand).

## What's in the world

- **Pets** — each place can have one of ten animals (dog, cat, rabbit, parrot, cow, horse, turtle, hamster, goat, or a fish pond). Tap to greet it; tap a dog again to throw a ball. One pet is your **companion** and walks (or rides) with you.
- **Hail a ride** — tap a car, taxi, auto, bus or tram; the character walks over and gets in, then tap a pin or a spot to be dropped nearby. Tap it again to get out.
- **Boats** — hail a passing boat, ferry or abra from the shore the same way.
- **Day and night** — the world follows each city's local clock; after dark the lamps, windows and string lights glow. Switch to Day / Sunset / Night in Settings.
- **Sit** — tap the campfire or a bench and the character walks over and sits; the companion settles beside you.
- **Weather, seasons & trees by place** — rain trees and gulmohar in Bangalore, banana plants in Goa, banyans in Chennai, acacias in Dubai, spruce and maple (with winter snow) in Toronto.
- **Looks** — switch the art style under Options: Clay, Monsoon, Print (eleven inks) or Duotone.

## In this folder

| File | What it is |
|---|---|
| `index.html` | The world. Open this. |
| `support.js`, `image-slot.js`, `_ds/` | The runtime it needs beside it. Don't rename. |
| [`RESEARCH.md`](RESEARCH.md) | What to gather before you fill it in. |
| [`SKILLS.md`](SKILLS.md) | What went into building it, if you want to extend it. |

## Good to know

- The ready-made cities keep their positions (Bangalore → Toronto, left to right). Any position can be a city kit or a generic city instead.
- Five places, six jobs, five postcards. If a place has more jobs than buildings, the extra pins float beside the street.
- A generic city keeps the weather of the position it sits in.
- Setup answers take priority over Tweaks for the same field; **Clear my details** hands them back to Tweaks.
- The **AI guide** (and *Match this city for me*) needs a host that provides `window.claude.complete`. On plain static hosting (like this demo) it shows a friendly fallback — turn it off under **Options** if you don't have one. Everything else works fully.

## Design system

The look of every world — colours, type, spacing, motion, the voice, the 3D-world
rules, and ~30 documented components — lives in [`design-system/`](design-system/). It's
the shared foundation behind the template, Ankur's world, and any world made from this one.

- [`design-system/README.md`](design-system/README.md) — the brand book (voice · colour · type · layout · motion · the 3D world).
- `design-system/showcase.html` — every component on one page, with a Day / Night switch.
- `design-system/tokens.json` / `tokens.css` — the day/night design tokens. Take every colour, size, radius and shadow from these; never hard-code a hex or px a token already carries.
- `design-system/starter.html` — the empty world layout, ready for a 3D canvas.

---

<div align="center">

Made by [Ankur Sinha](https://www.sinhaankur.com). Fork it, fill it in, make it yours.

</div>
