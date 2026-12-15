# Panel

The paper side panel that slides in on the right for every section (About, Story, Work, Ask, Passport, an opened pin or postcard), and the smaller Settings sheet.

## Use

- **Panel** (`w-panel`): 440px wide (`size-panel`), 16px from the right edge, between the nav bar and the bottom buttons, scrolling inside. Padding 20px 22px 28px; sections 18px apart.
- The head row is always the kicker on the left (`ink-faint`: "My story", "Pin 4 · My work", "Postcard · Places I remember") and the close button on the right.
- Then a `display` title (34px), then a lede in `ink-muted`. Section headings inside are `w-section-title` (15px/800 with a quiet count) or `w-overline` (UPPERCASE 13px).
- **Sheet** (`w-sheet`): Settings — 300px, 20px radius, opens under the ⚙ button. Rows are separated by `w-divider`.
- Only one panel at a time. Opening a pin replaces whatever is open.

## Markup

```html
<aside class="w-panel" aria-label="Work">
  <div class="w-panel__head"><span class="w-panel__kicker">Pin 4 · My work</span><button class="w-close" aria-label="Close">×</button></div>
  <h2 class="w-panel__title">Work</h2>
  <p class="w-panel__lede">…</p>
  <!-- cards, timeline, cells … -->
</aside>
```

React: `<World.Panel kicker="Passport" title="Passport" lede="…" onClose={close}>…</World.Panel>`, `<World.Sheet title="Settings" onClose={close}>…</World.Sheet>`.
