# FloatButton

A 48px paper square that floats over the world in a corner: help (?) and the passport bottom-left, fit-all (⛶) and back-to-me (◎) bottom-right.

## Use

- Pin them 16px (`space-16`) from the viewport edges with 10px (`space-10`) between them.
- Give a glyph-only button an `aria-label` ("How to explore", "See the whole world", "Back to me").
- The wide form (`w-float--wide`) is the passport: a coral badge with ✉ and the count of stamps, `3/16`.
- They lift 2px on hover.

## Markup

```html
<button class="w-float" type="button" aria-label="How to explore">?</button>
<button class="w-float w-float--wide" type="button">
  <span class="w-float__badge" aria-hidden="true">✉</span><span class="w-float__count">3/16</span>
</button>
```

React: `<World.FloatButton aria-label="Back to me">◎</World.FloatButton>`, `<World.FloatButton badge="✉" count="3/16" onClick={openPassport} />`.
