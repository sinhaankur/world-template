# MapPin

Markers that stand over the 3D world: a numbered coral teardrop for each job, a tilted postcard for each remembered place.

## Use

- **Pin** (`w-pin`): 30px teardrop rotated −45° with a 2.5px paper edge, number upright inside. Numbers follow the career order. An opened pin turns `coral-visited`.
- **Postcard marker** (`w-card-marker`): 38×28 paper card tilted −6° with two coral lines; its stamp corner fills coral once opened.
- **Hover label** (`w-pin-label`): name plus a coral hint — "✓" when stamped, "?" for an unopened postcard.
- Buttons lift 5px and grow 10% on hover with the springy `cubic-bezier(.3, 1.7, .5, 1)`.
- **Large pin** (`w-pin--lg`, 40px, no edge): heads the panel of an opened work item.

## Markup

```html
<div class="w-pin-wrap">
  <span class="w-pin-label">Building for the web<span>✓</span></span>
  <button class="w-pin-btn" aria-label="Open Building for the web"><span class="w-pin w-pin--stamped"><span>3</span></span></button>
</div>
<span class="w-card-marker is-stamped"><i></i><b></b><b></b></span>
```

React: `<World.MapPin glyph="3" label="Building for the web" hint="✓" stamped onClick={…} />`, `kind="postcard"`, `size="lg"`. The consumer projects the 3D anchor to screen and positions the wrapper.
