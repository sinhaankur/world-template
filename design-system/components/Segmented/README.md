# Segmented

A row of mutually exclusive options: the floating mode bar over the avatar (Walk · Ride · Ask), or the inset control inside Settings (Live · Day · Sunset · Night).

## Use

- **Floating** (`w-seg`): appears above the avatar when it is tapped. The chosen option is `ink`; Ride, when chosen, is `coral` (`is-coral`) because it moves the person.
- **Inset** (`w-seg--inset`): a `sand-200` track inside a sheet; the chosen option is a raised `paper` tile with `shadow-seg`.
- Every option is 44px tall. Mark the chosen one with `aria-pressed="true"` and `is-on`.

## Markup

```html
<div class="w-seg" role="group" aria-label="How to move">
  <button class="w-seg__opt is-on" aria-pressed="true">Walk</button>
  <button class="w-seg__opt" aria-pressed="false">Ride</button>
</div>
<div class="w-seg w-seg--inset" role="group" aria-label="Time of day">…</div>
```

React: `<World.Segmented options={['Walk', {value:'Ride', tone:'coral'}, 'Ask']} value={mode} onChange={setMode} />`, `inset` for the Settings form.
