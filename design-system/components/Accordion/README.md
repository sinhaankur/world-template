# Accordion

The numbered list of projects inside an opened work item. Rows with a description open and close with + / −.

## Use

- Lives on `sand-100` (radius 16px, 4px 14px padding); rows are split by `rule`.
- Number in coral-deep (`01`), project name in 15px/700, mark on the right. A row with no description has no mark and does not respond.
- Descriptions are one or two sentences, indented to line up with the name.

## Markup

```html
<div class="w-list">
  <div class="w-list__row">
    <button class="w-list__head" aria-expanded="false"><span class="w-list__num">01</span><span class="w-list__name">…</span><span class="w-list__mark">+</span></button>
    <p class="w-list__desc" hidden>…</p>
  </div>
</div>
```

React: `<World.Accordion items={[{name, desc}]} />` keeps its own open state.
