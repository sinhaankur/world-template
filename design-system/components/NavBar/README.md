# NavBar

The paper bar at the top right of the world: a few one-word sections, then the day/night and settings glyphs.

## Use

- Pinned 16px from the top and right. It wraps on narrow screens; "About me" shortens to "About" there.
- Items open side panels: About me, Story, Work, Ask, then Résumé as a link. Keep it to one word each.
- Icon items: ☾ / ☀ (switches to the other time of day, with an `aria-label` saying which) and ⚙ (settings).
- Items hover to `sand-200`. On touch they get 12px padding and 44px icon targets.

## Markup

```html
<nav class="w-nav" aria-label="Main">
  <button class="w-nav__item" type="button">Story</button>
  <a class="w-nav__item" href="resume.pdf" target="_blank" rel="noopener">Résumé</a>
  <button class="w-nav__icon" type="button" aria-label="Switch to night">☾</button>
</nav>
```

React: `<World.NavBar items={[{label:'Story', onClick}, {label:'☾', icon:true, ariaLabel:'Switch to night', onClick}]} />`.
