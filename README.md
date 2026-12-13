# World Template

A walkable 3D portfolio. Five places joined by bridges, a pin for each job, postcards for the places you remember, a career ride that plays your route in order, and an AI guide that answers from what you type in.

## Open it

Open `World Template.dc.html` in a browser. Keep `support.js`, `image-slot.js` and the `_ds` folder beside it.

Also in this folder: `RESEARCH.md` lists what to gather before you fill it in, and `SKILLS.md` lists what went into building it.

It needs an internet connection: the 3D engine loads from the web.

## Make it yours

Everything is edited in the Tweaks panel. Nothing needs code.

- **Profile**: name, headline, two about paragraphs, skills (comma separated), email, website, LinkedIn, résumé link, and extra facts for the AI guide. Open "About me" in the world to drop in a photo.
- **Character**: skin, hair colour, hair style, beard, jacket colour.
- **Place 1 to 5**: pick the ready-made city for that position or "Generic city", and give it a name. A generic city takes a style (Downtown, Old town, Beach town, Campus) and a landmark (Clock tower, Lighthouse, Dome hall, Monument, None).
- **Job 1 to 6**: place, company, role, dates, description, link. Write projects as `Name: description; Name: description`. Set the place to "Not used" to remove a job.
- **Postcard 1 to 5**: place, title, caption, and the story on the back.
- **Options**: AI guide, pets, people, world scale.

Jobs play in the career ride in the order Job 1 to Job 6. The world starts at the place of your last job.

When you change a place, a company name or the character, the world rebuilds after a short pause.

## Limits

- The ready-made cities stay in their own positions: Bangalore, Goa, Chennai, Dubai, Toronto, left to right. Any position can be a generic city.
- Five places, six jobs, five postcards.
- If a place has more jobs than buildings, the extra pins float beside the street.
- A generic city keeps the weather of the position it sits in.
- The AI guide needs a host that provides `window.claude.complete`. Without it the panel shows a fallback message. Turn it off under Options if you don't have one.
