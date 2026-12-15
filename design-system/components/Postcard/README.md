# Postcard

A 3:2 card for a place that stayed with the person: a photo with a "Greetings from" label on the front, a handwritten story with postmark and stamp on the back. It flips in 3D.

## Use

- Stock is `paper-bright` with `shadow-card`, 10px inside the photo edge.
- Front: the photo fills a 9px-radius well (`photo` while loading); the coral label sits bottom-left: "GREETINGS FROM" over the city.
- Back: the story on the left in Caveat (`hand`, 21px), written by the person — no placeholder text in a published world (`ink-placeholder` only while editing). On the right: a postmark (city and year), a postage stamp (the name in its own script), and two handwritten address lines: "To: you" and the person's site.
- Flip with `transform: rotateY(180deg)` over .75s `cubic-bezier(.3, 1.35, .5, 1)`, `perspective: 1400px`, `backface-visibility: hidden` on both faces.
- Actions under it: "Read the back" / "Flip to the photo", "Walk here", "Next stamp · City →".

## Markup

```html
<div class="w-postcard"><div class="w-postcard__photo"><img src="…" alt="…">
  <span class="w-greet"><span class="w-greet__from">Greetings from</span><span class="w-greet__city">Dharwad</span></span></div></div>
<div class="w-postcard w-postcard--back">
  <p class="w-postcard__story">…</p>
  <div class="w-postcard__side">
    <div class="w-postcard__marks"><span class="w-postmark">Dharwad 1993</span><span class="w-postage">ಧಾರವಾಡ</span></div>
    <div class="w-postcard__lines"><span class="w-postcard__line">To: you</span><span class="w-postcard__line">site</span></div>
  </div>
</div>
```

React: `<World.Postcard city="Dharwad" photo="…" />`, `<World.Postcard side="back" story="…" postmark="Dharwad 1993" glyph="ಧಾರವಾಡ" from="…" />`.
