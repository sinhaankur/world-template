# GalleryTile

A screenshot tile in the Selected work grid, and the horizontal row of screenshots inside an opened item.

## Use

- **Tile** (`w-tile`): two per row (`w-gallery`). The image keeps the 832:900 ratio of phone screens on an `ink` ground, then the project name (14px/800) and "What it is · Where" ("Operations dashboard · HCL"). A tile opens the stop; an `<a>` tile goes to the case study.
- **Screenshot** (`w-shot` in a `w-shots` scroller): 190×206, `shadow-photo`, caption under it. Scrolls sideways with snap.
- Use the person's real screenshots only. No stock imagery, no mock devices.

## Markup

```html
<div class="w-gallery">
  <button class="w-tile"><img class="w-tile__img" src="…" alt=""><span class="w-tile__title">L3Harris</span><span class="w-tile__sub">Operations dashboard · HCL</span></button>
</div>
<div class="w-shots"><figure class="w-shot"><img src="…" alt="…"><figcaption>…</figcaption></figure></div>
```

React: `<World.GalleryTile src title sub onClick />`, `<World.Screenshot src caption />`.
