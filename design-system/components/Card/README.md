# Card

A `sand-100` block inside a panel: a stop on the career route, a principle, a setup group.

## Use

- Padding 14px, radius `radius-card` (18px), 8px between rows. Setup groups use `w-card--group` (12px, 16px radius).
- Head row: a coral-deep number (`01`, `02` …), the title (19px for places, 17px `--sm` for ideas), and dates on the right in `ink-faint`.
- Text is `ink-muted`; use `w-card__text--body` (`ink-body`) when it is the main reading.
- Chips inside a card are the **paper** tone, so they stand off the sand.
- Never nest a card inside a card, and never give it a coloured edge.

## Markup

```html
<div class="w-card">
  <div class="w-card__head">
    <span class="w-card__lead"><span class="w-card__num">03</span><span class="w-card__title">Bengaluru</span></span>
    <span class="w-card__meta">2012 – now</span>
  </div>
  <span class="w-card__text">…</span>
  <div class="w-chips"><button class="w-chip w-chip--paper">…</button></div>
</div>
```

React: `<World.Card num="03" title="Bengaluru" meta="2012 – now" text="…">{chips}</World.Card>`.
