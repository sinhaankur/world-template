# Timeline

The life story as chapters on a rail: coral dots with a `coral-tint` halo, joined by a `sand-300` line, oldest first.

## Use

- Each chapter: when and where (`meta`, coral-deep: "2016 – 2018 · Bengaluru"), a title in the person's words, a short paragraph in `ink-body`, an optional gain chip ("+ what it taught"), and chips that jump to the stops it mentions.
- Start where the person grew up and end now. Dates are years joined by a spaced en dash ("2016 – 2018", "2024 – now").
- The last chapter has no line below its dot (the stylesheet hides it).

## Markup

```html
<div class="w-timeline">
  <div class="w-chapter">
    <div class="w-chapter__rail"><span class="w-chapter__dot"></span><span class="w-chapter__line"></span></div>
    <div class="w-chapter__body">
      <span class="w-chapter__when">2016 – 2018 · Bengaluru</span>
      <span class="w-chapter__title">Making things clear</span>
      <span class="w-chapter__text">…</span>
      <span class="w-chip w-chip--gain">+ Data visualisation and end-to-end product</span>
    </div>
  </div>
</div>
```

React: `<World.Timeline chapters={[{when, title, text, gain, chips:['Analytics Quotient · Snowtint']}]} />`.
