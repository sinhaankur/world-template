# Stat

Four small tiles under the story lede, each a coral-deep number over a two- or three-word label.

## Use

- Always four, in a 4-column grid (`w-stats`), 6px apart.
- Numbers must be real and checkable from the story (a year, a count of cities or chapters). No vanity figures.
- Labels are lowercase phrases that finish the number: "years in design", "companies", "platforms".

## Markup

```html
<div class="w-stats">
  <div class="w-stat"><span class="w-stat__value">12</span><span class="w-stat__label">years in design</span></div>
  …
</div>
```

React: `<World.StatGrid stats={[{value:'12', label:'years in design'}, …]} />` or single `<World.Stat />`.
