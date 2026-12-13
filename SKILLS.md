# Skills used

What went into building this world, so you know what you'd need to extend it. Filling in the template needs none of these.

## Design

- **Concept and story**: a career told as a route through places, in the order it happened.
- **Interaction design**: walk by click, tap or keyboard; ride mode; map pan, zoom and turn; pins, postcards and a passport that fills as you explore.
- **Content writing**: short first-person captions for each stop, job and postcard.
- **Art direction**: a warm clay-toy look with rounded edges, soft shadows and a limited palette per city.
- **Sound design**: waves, wind, birds, footsteps and interface sounds, each with its own volume setting.
- **Accessibility**: a calm mode that follows the reduced-motion setting, 44px touch targets, keyboard control.

## Build

- **3D scene building** with three.js: an orthographic camera at a fixed angle, every building made from simple rounded shapes.
- **Procedural modelling**: towers, trees, vehicles, boats, people and landmarks are assembled in code, not imported models.
- **Texture drawing**: signs, windows, paving and asphalt are painted onto canvases at load.
- **Movement**: lane-based routing between places, obstacle checks, traffic that follows a rectangular loop, boats on set routes.
- **Weather and seasons** chosen from the current month for each place.
- **Audio** generated in the browser with the Web Audio API. No sound files.
- **Saved state**: passport stamps and settings are kept in the browser's local storage.
- **AI guide**: a prompt assembled from the profile, jobs and postcards, with an instruction to answer only from those facts.
- **Performance tiers**: lighter effects on phones and low-memory devices.

## To add a hand-built city of your own

You'd need the 3D scene building and procedural modelling skills above, plus reference research for that city (see `RESEARCH.md`). The five ready-made cities are each a single function in the page's code and are the best examples to copy from.
