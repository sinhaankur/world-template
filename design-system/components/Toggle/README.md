# Toggle

A whole-row switch in Settings: label and a one-line explanation on the left, a 42×24 switch on the right.

## Use

- The row is the button (`aria-pressed`). On is `coral`, off is `sand-500`; the white knob slides 18px.
- Label says the feature ("Footsteps"), the sub line says what it affects ("Stone and wooden bridges"). If a change needs a reload, say so in the sub line.

## Markup

```html
<button class="w-toggle" type="button" aria-pressed="true">
  <span class="w-toggle__text"><span class="w-toggle__label">Sound</span><span class="w-toggle__sub">Everything you hear</span></span>
  <span class="w-switch" aria-hidden="true"></span>
</button>
```

React: `<World.Toggle label="Sound" sub="Everything you hear" on={on} onChange={setOn} />`.
