# Field

A label over a 44px input, select or textarea with a 2px `sand-300` border on a white `field` fill.

## Use

- Label above, 13px/800 in `ink-soft`, written as the thing to enter ("Role and city", "What you did there").
- On focus the border turns `coral`; keyboard focus also gets the `focus` ring.
- Group short fields in `w-fields` (auto-fit columns, min 150px). Textareas start at 76px and grow vertically.
- Helper text goes below a group in `caption` / `ink-soft`, not inside the field.

## Markup

```html
<label class="w-field"><span class="w-field__label">Name</span><input class="w-input"></label>
<label class="w-field"><span class="w-field__label">City</span><select class="w-input">…</select></label>
<label class="w-field"><span class="w-field__label">About you</span><textarea class="w-input"></textarea></label>
```

React: `<World.Field label="Name" value={v} onChange={…} />`, `as="select" options={[…]}`, `as="textarea"`.
