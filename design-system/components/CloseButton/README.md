# CloseButton

A round `sand-200` button with ×, in the top-right corner of a sheet (30px), panel (34px) or ride card (40px).

## Use

- Always give it an `aria-label`: "Close", or what closing does ("End the ride").
- On touch screens every size grows to `size-control` (44px); the stylesheet does this with `pointer: coarse`.

## Markup

```html
<button class="w-close" type="button" aria-label="Close">×</button>
```

React: `<World.CloseButton size="lg" aria-label="End the ride" onClick={end} />`.
