# LoadingChip

A paper chip centred on the ground while the 3D world builds, with the percentage in coral-deep.

## Use

- Words describe the world, not the machinery: "Building the islands", never "Loading assets".
- If the 3D cannot start, replace it with a centred sentence on the ground that says what still works: "The 3D world couldn't load in this browser. The passport and work list still open everything."

## Markup

```html
<div class="w-loading" role="status">Building the islands<span>42%</span></div>
```

React: `<World.LoadingChip progress="42%" />`.
