# RideCard

The card at the bottom centre while the career ride plays: a big year, where and what, one line of story, progress dots and controls.

## Use

- 600px wide (`size-ride`), radius 22px, `shadow-panel`; replaces the Ride pill while playing.
- Year in `year` (30px, coral-deep, tabular). Works with BC / AD years ("753 BC").
- Controls: Pause / Play (dark), Next stop and Open this stop (soft). The × ends the ride.
- The lede is one sentence; on small screens it can be hidden.

## Markup

```html
<div class="w-ridecard">
  <div class="w-ridecard__head"><span class="w-ridecard__year">2016</span>
    <span class="w-ridecard__what"><span class="w-ridecard__title">…</span><span class="w-ridecard__sub">…</span></span></div>
  <button class="w-close w-close--lg" aria-label="End the ride">×</button>
  <p class="w-ridecard__lede">…</p>
  <div class="w-dots">…</div>
  <div class="w-row"><button class="w-btn w-btn--dark">Pause</button>…</div>
</div>
```

React: `<World.RideCard year="2016" title sub lede total={7} done={2} onClose={end}>{buttons}</World.RideCard>`.
