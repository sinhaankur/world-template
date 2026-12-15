# Swatch

A 44px colour circle for building the avatar in setup; the picked one gets a paper gap and an ink ring.

## Use

- Rows of four, 12px apart: skin (`avatar-skin-1…4`), hair (`avatar-hair-1…4`), jacket (`avatar-jacket-1…4`).
- Picked state: `box-shadow: 0 0 0 3px paper, 0 0 0 5px ink` (the `is-on` class) and `aria-pressed="true"`.

## Markup

```html
<button class="w-swatch is-on" aria-label="Pick this colour" aria-pressed="true" style="background:var(--avatar-skin-1)"></button>
```

React: `<World.Swatch color="var(--avatar-hair-2)" selected onClick={…} />`.
