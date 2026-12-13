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

It's a warm, toy-like world you *walk* instead of scroll. Everything is edited in
an in-world **Tweaks panel** — you never touch the code.

## Make it yours

1. Click **[Use this template](https://github.com/sinhaankur/world-template/generate)** to get your own copy (or download the ZIP).
2. Open `index.html` in a browser — keep `support.js`, `image-slot.js` and the `_ds` folder beside it.
3. Open the **Tweaks** panel and fill it in. The world rebuilds after a short pause when you change a place, a company, or the character.

> Needs an internet connection — the 3D engine loads from the web.

### What you can set — all in the Tweaks panel, no code

- **Profile** — name, headline, two about paragraphs, skills (comma separated), email, website, LinkedIn, résumé link, and extra facts for the AI guide. Open **About me** in the world to drop in a photo.
- **Character** — skin, hair colour, hair style, beard, jacket colour.
- **Place 1–5** — a ready-made city (Bangalore · Goa · Chennai · Dubai · Toronto) or a **Generic city** with a style (Downtown, Old town, Beach town, Campus) and a landmark (Clock tower, Lighthouse, Dome hall, Monument).
- **Job 1–6** — place, company, role, dates, description, link. Write projects as `Name: description; Name: description`. Set a job's place to **Not used** to remove it.
- **Postcard 1–5** — place, title, caption, and the story on the back.
- **Options** — AI guide, pets, people, world scale.

Jobs play in the career ride in order (Job 1 → Job 6). The world opens at the place of your last job.

## In this folder

| File | What it is |
|---|---|
| `index.html` | The world. Open this. |
| `support.js`, `image-slot.js`, `_ds/` | The runtime it needs beside it. Don't rename. |
| [`RESEARCH.md`](RESEARCH.md) | What to gather before you fill it in. |
| [`SKILLS.md`](SKILLS.md) | What went into building it, if you want to extend it. |

## Good to know

- The ready-made cities keep their positions (Bangalore → Toronto, left to right). Any position can be a generic city instead.
- Five places, six jobs, five postcards. If a place has more jobs than buildings, the extra pins float beside the street.
- A generic city keeps the weather of the position it sits in.
- The **AI guide** needs a host that provides `window.claude.complete`. On plain static hosting (like this demo) it shows a friendly fallback — turn it off under **Options** if you don't have one. Everything else works fully.

---

<div align="center">

Made by [Ankur Sinha](https://www.sinhaankur.com). Fork it, fill it in, make it yours.

</div>
