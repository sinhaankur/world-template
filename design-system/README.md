World Portfolio is the look of the walkable 3D portfolios: a person's life laid out as real places on islands joined by bridges, with their work as red pins and their memories as postcards. The interface floats over that world like paper notes on a sand table — warm paper panels, one coral accent, one rounded sans, and a passport you fill by opening things. It is shared by the World Template, Ankur Sinha's world and Raghavendra Vernekar's world, and by any new world made from the template.

## Using this system

- Load `project/tokens.css`, then `project/components/bundle.css`. The stylesheet pulls Nunito Sans and Caveat from Google Fonts; Avenir Next comes from the visitor's system where it exists.
- Take every colour, size, radius and shadow from the tokens (`var(--paper)`, `var(--space-16)`, `var(--radius-panel)`, `var(--shadow-float)`). Never type a hex or a px value that a token already carries.
- Build with the `w-` classes. Each component page shows the markup; copy it. For React, load React 18 and `components/bundle.js`, then use `window.World.Button`, `World.Panel` and the rest (props are in `components/index.d.ts`).
- Set `data-theme="night"` on `<html>` (or any wrapper) for the Night theme. Day is the default.
- A page that hosts a world sets `body` to `ground`, puts the 3D canvas full-bleed, lays `w-world-light` over it, and floats the interface on top.

## Voice

- The person speaks in the first person, plainly: "Every red pin is a job. Every postcard is a place that stayed with me. Open one and it gets stamped here." "My work", "Places I remember", "Ask me".
- Labels are sentence case and start with a verb: "Ride my career", "Read the back", "Walk here", "Flip to the photo", "Let's go". The world speaks warmly but never cutely; no exclamation marks in the interface (an avatar's own line may have one: "Ahoy! Wait for me.").
- Join facts with a spaced middle dot: "Stamped · Bengaluru · 2016", "Pin 4 · My work", "Analytics Quotient · Snowtint". Dates are years with a spaced en dash: "2016 – 2018", "2024 – now". Open-ended spans in running text use "to": "2012 to now".
- Say what the world does, not what the software does: "Building the islands", not "Loading assets". When something fails, say what still works.
- When an AI answers, say so and say what it knows: "An AI answers here, using only my résumé and case notes. It can get things wrong, so check the case studies for anything important."
- No emoji. The small glyphs listed under Iconography are the only pictographs.
- Never invent a fact about the person. Every year, company, number and story comes from them.

## Colour

- `ground` is the sand table under everything; by night it is the night sky. `paper` is every floating surface. `sand-100` marks things set into a panel (cards, chips, stat tiles), `sand-200` is the soft button and the hover on paper, `sand-300` draws hairlines.
- Text is `ink` for titles and names, `ink-body` for long reading inside cards, `ink-muted` for ledes, `ink-soft` for labels and captions, `ink-faint` only for meta that repeats something said elsewhere (it is 3.8:1 on paper by day, the pages' own value).
- `coral` is the only accent, and it always means "this is the person's": their pins, their stamps, the one primary button, the timeline dots, toggles that are on. Put `on-coral` on it. Use `coral-deep` when coral has to be text (years, numbers, links, stamps). `coral-tint` is hover and halo; `coral-wash` fills a stamped passport cell.
- `sky-tint` with `sky-ink` is used once: the "+ what it taught" chip in the timeline.
- The `world-*` tokens are the 3D scene's materials and the `light-*` tokens its time of day. They are the same in both themes: at night the scene's lights change, not the materials. The `avatar-*` tokens are the twelve choices in setup.
- Night is a full second theme for the interface, drawn from the world's night lighting (sky `light-night-sky`, moonlight, lamps). Every text pair in it meets 4.5:1. The current pages switch only the 3D scene to night and keep the interface in Day.

## Type

- One family for the whole interface: `sans` ("Avenir Next", Avenir, then Nunito Sans). Weights are 400 for reading, 600–700 for labels, 800 for titles and anything you tap in a bar.
- Titles are tight (`letter-spacing: -0.02em`, line-height 1–1.15): `display` 34px for panel titles, `headline` 32px for an opened item, `title-lg` 28px for dialogs, `title` 19px for chapters and stops.
- Reading sizes are 14–16px at 1.5–1.6 line height: `body-lg` for About, `body` for ledes, `body-sm` in cards and chat.
- Small labels are bold, never light: `label` 13/800 for field labels, `overline` 13/800 UPPERCASE +0.05em for story sections, `meta` 12/800 for dates in coral-deep, `micro` 11/700 in passport cells.
- `hand` (Caveat) is only for what the person wrote on the back of a postcard, and the address lines under it.
- Numbers that change in place (the ride year) use tabular figures.

## Space, layout and shape

- The interface hugs the edges of the world, 16px in (`space-16`): name tag top left, nav bar top right, help and passport bottom left, fit-all and back-to-me bottom right, the Ride pill bottom centre. Everything else is the 3D world; keep the middle clear.
- One side panel at a time on the right, 440px (`size-panel`), between the nav bar and the bottom buttons. Settings is a 300px sheet under ⚙. Dialogs are centred over a scrim.
- Spacing steps are the pages' own: 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26px. Inside a panel sections sit 18px apart (26px in the story), cards 10px apart, chips 6px apart.
- Corners are soft and specific: 12px for buttons and inputs (`radius-control`), 16px for bars and bubbles (`radius-bar`), 18px for cards, 24px for panels and dialogs, pills for chips and toggles. Pins are teardrops with one 4px corner.
- Everything you can touch is at least 44px tall on touch screens (`size-control`).

## Elevation

- Things float over the world with soft, warm shadows tinted with `ink`: `shadow-float` for bars and buttons, `shadow-bubble` for bubbles, `shadow-panel` for panels, `shadow-modal` for dialogs, `shadow-pin` for pins standing in the world.
- Inside a panel nothing casts a shadow except a chip that sits on a sand card (`shadow-hair`) and screenshots (`shadow-photo`). Separate with `sand-100` fills, not borders.

## Motion and states

- Hover: items on paper turn `sand-200`; chips, soft buttons and tiles on sand turn `coral-tint`; floating buttons and passport cells lift 2px; pins lift 5px and grow 10% on a spring (`cubic-bezier(.3, 1.7, .5, 1)`, .2s).
- The postcard flips in 3D over .75s (`cubic-bezier(.3, 1.35, .5, 1)`). Toggles slide over .2s. Bubbles fade over .2s.
- Focus: a solid 2px `focus` ring with a 2px offset on every interactive part, set by the stylesheet. Inputs also turn their border `coral` on focus.
- Disabled: `opacity-disabled` (0.45), left in place.
- Calm mode in Settings stops the world's ambient motion; respect `prefers-reduced-motion` the same way.

## Iconography

- No icon library. Icons are text glyphs in the interface font at 17–19px, weight 700–800: ? ⛶ ◎ ⚙ ☾ ☀ ✉ × ✓ → ↗ + −, and weather ☀ ☂ ☁ ❄ before a word ("☂ Light rain").
- The one drawn icon is the Ride pill's play triangle, `assets/Icons/play.svg`, in `currentColor`.
- Give every glyph-only button an `aria-label` that says what it does ("Back to me", "Switch to night").

## Marks

- `assets/Marks/world-mark.svg` is the World mark: a paper map pin on a coral tile. Use it as the favicon of the template and of any world without a monogram.
- A person's world may use a monogram on the same tile instead (`assets/Marks/monogram-rv.svg`). There is no wordmark: the person's name is set in `name` in the name tag.

## The 3D world

- Islands sit left to right in the order of the person's life and are joined by bridges; each island is a real place they lived, studied or worked, never a concept ("Gallery", "Studio").
- Buildings carry the work: one numbered pin per job, with a sign naming the chapter and its years. Postcards stand on the island they belong to.
- Materials come from `world-*`; flags, signs and landmarks are real for that place. Use the place's own name in its own script on the postage stamp (ಧಾರವಾಡ, Ἀθῆναι).
- Day, sunset and night follow each city's local clock; `light-*` holds the colours the scene mixes in.

## Adding to this system

Anyone who can edit it can add to it here:

- **Tokens**: add or change colours, type styles, spacing and radii on this page. Give every new token a usage note naming where it goes and, for text, the surfaces it reads on in both themes; check 4.5:1 in Day and Night. Keep names in the existing families (`sand-*`, `ink-*`, `coral-*`, `world-*`).
- **A new world**: add its marks under `assets/Marks` and any new scene materials as `world-*` tokens. Its interface should need nothing new.
- **A component**: add a folder `components/<Name>/` with a `README.md` (first sentence says what it is) and a `preview.html` (first line `<!-- @dsCard group="…" height=… -->`), put its classes in `components/bundle.css` with the `w-` prefix and token values only, and, if it has a React form, add it to `components/bundle.js` (and its header) and `components/index.d.ts`.
- Build only from something that exists on a world page. If you invent something new, say so in its README.

## Components

| Group | Components |
| --- | --- |
| Actions | Button, FloatButton, RidePill, CloseButton |
| Navigation | NavBar, Segmented |
| Labels | Chip, Stamp (with Postmark and Postage) |
| Surfaces | Panel (with Sheet), Card, Stat, Dialog |
| Story | Timeline, Accordion, GalleryTile (with Screenshot), AboutHeader |
| Inputs | Field, Toggle, Slider, Swatch, AskBox |
| World | NameTag, MapPin, SpeechBubble, Postcard, PassportCell, Meter, RideCard, LoadingChip |

Intentional additions, not on the pages yet: the Night theme for the interface, the `focus` ring, and the `pointer: coarse` sizing written into the stylesheet (the pages do this in script).
