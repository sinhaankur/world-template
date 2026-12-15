# Dialog

A centred paper card over a scrim, for the help sheet ("Getting around") and the four-step setup.

## Use

- **Help** (`w-dialog` on `w-scrim`, scrim `scrim-light`): 460px, padding 26px, a 28px title, a two-column `dl` of verbs and plain explanations, and one primary button ("Let's go"). Clicking the scrim closes it.
- **Setup** (`w-dialog w-dialog--setup` on `w-scrim w-scrim--strong`): 560px, padding 24px, progress dots on top, a step title and count, fields, then Back / Skip on the left and Download / Next on the right. Notes go in a `w-notice`.
- Dialogs use `shadow-modal`. Only one at a time.

## Markup

```html
<div class="w-scrim" onclick="close()">
  <div class="w-dialog" role="dialog" aria-modal="true" aria-label="Getting around">
    <h2 class="w-dialog__title">Getting around</h2>
    <dl class="w-dialog__grid"><dt>Walk</dt><dd>…</dd></dl>
    <button class="w-btn w-btn--primary w-btn--lg">Let's go</button>
  </div>
</div>
```

React: `<World.Dialog title="Getting around" onClose={close}>…</World.Dialog>`; `wide strong` for setup. The consumer positions the scrim (fixed, inset 0).
