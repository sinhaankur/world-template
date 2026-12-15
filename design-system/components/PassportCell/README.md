# PassportCell

One slot in the passport for each pin, postcard and pet: a dashed empty slot with a large "?" until it is opened, then a stamped coral card, slightly tilted.

## Use

- Grid of cells at least 122px wide (`w-cells`), 10px apart. Order follows the career, then places.
- Empty: 2px dashed `sand-500`, the "?" in `ghost`. Stamped: 2px solid `coral` on `coral-wash`, title in `ink`, tilted −1.2° / +1.2° alternately.
- Top row: two-digit code and city in `micro`. Bottom: year for work, local name for places.
- Pets use the smaller `w-pet` cell: dashed until met, then solid `coral` on `coral-tint` with "Kind · City".
- A cell opens its item and walks the avatar there.

## Markup

```html
<div class="w-cells">
  <button class="w-cell is-stamped"><span class="w-cell__top"><span>01</span><span>Dharwad</span></span><span class="w-cell__title">St. Joseph's</span><span class="w-cell__sub">1993</span></button>
  <button class="w-cell"><span class="w-cell__top"><span>03</span><span>Bengaluru</span></span><span class="w-cell__title">?</span><span class="w-cell__sub"></span></button>
</div>
```

React: `<World.PassportCell code="01" city="Dharwad" stamped title="St. Joseph's" sub="1993" onClick={…} />`.
