# Slider

A native range input in `coral` (accent-color), with its label and current value on one line above it.

## Use

- For continuous settings only: Volume, Waves. Show the value as a percentage in `ink-faint`.
- Keep the browser's native control; only its accent is themed.

## Markup

```html
<label class="w-slider"><span class="w-slider__label">Volume<span class="w-slider__value">60%</span></span><input type="range" min="0" max="100" value="60"></label>
```

React: `<World.Slider label="Volume" value={60} onChange={…} />`.
