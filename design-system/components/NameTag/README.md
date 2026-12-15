# NameTag

The paper tag at the top left of the world: the person's name, then the city the avatar stands in with its live weather and local time.

## Use

- Pinned 16px from the top and left. It updates as the avatar crosses a bridge into the next city.
- Name in `name` (17px/700). The second line is `ink-soft` 12px: the city, then in `coral-deep` 800 the local time, month and season ("4:12 pm · Dec 2026 · Winter"), then the weather as a glyph and words ("☂ Light rain", "☀ Clear").

## Markup

```html
<div class="w-nametag">
  <span class="w-nametag__name">Raghavendra Vernekar</span>
  <span class="w-nametag__line"><span>Bengaluru</span><span class="w-nametag__hi">4:12 pm · Dec 2026</span><span class="w-nametag__hi">☂ Light rain</span></span>
</div>
```

React: `<World.NameTag name="…" city="Bengaluru" highlights={['4:12 pm · Dec 2026', '☂ Light rain']} />`.
