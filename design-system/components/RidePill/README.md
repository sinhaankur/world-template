# RidePill

The ink pill centred at the bottom of the world that starts the guided ride through every stop.

## Use

- One per world, centred horizontally above the bottom edge, shown only while no ride is running.
- Label in first person: "Ride my career", or the world's own phrase ("Ride through history"). The quiet span after it gives the range: "2012 to now", "753 BC to AD 529".
- The play triangle is `assets/Icons/play.svg`, drawn in `currentColor`.

## Markup

```html
<button class="w-ride-pill" type="button">
  <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 1l10 6-10 6z"/></svg>
  <span>Ride my career</span><span class="w-ride-pill__span">2012 to now</span>
</button>
```

React: `<World.RidePill span="2012 to now" onClick={startRide}>Ride my career</World.RidePill>`.
