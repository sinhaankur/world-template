# Meter

Progress drawn as equal segments: the passport meter (8px, one segment per stamp) and the thin dots of the ride and setup (4px).

## Use

- **Passport meter** (`w-meter`): filled segments are `coral`, the rest `sand-300`. Always next to the words "5 of 12 stamped" — the segments alone never carry the number.
- **Dots** (`w-dots`): done in `coral`, the stop that is playing in `coral-current`, the rest `sand-300`.

## Markup

```html
<div class="w-meter" role="img" aria-label="5 of 12"><span class="is-on"></span>…<span></span></div>
<div class="w-dots"><span class="is-done"></span><span class="is-current"></span><span></span></div>
```

React: `<World.Meter total={12} done={5} />`, `<World.Meter variant="dots" total={7} done={2} current />`.
