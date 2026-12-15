# AboutHeader

The top of the About panel: an 84px round portrait and a first-person greeting over the role and city.

## Use

- Greeting in the person's voice: "Hi, I'm Raghavendra". Role line: "Product designer · Bengaluru".
- The portrait is cropped to a circle with the face high (object-position 50% 28%). With no photo the circle stays `sand-200`; never put initials or an illustration in it.
- Follow it with the About paragraph in `body-lg`, then a primary "Read my story" button, then Skills chips and links.

## Markup

```html
<div class="w-about">
  <div class="w-avatar"><img src="portrait.jpg" alt="Raghavendra Vernekar"></div>
  <div class="w-about__text"><span class="w-about__hi">Hi, I’m Raghavendra</span><span class="w-about__role">Product designer · Bengaluru</span></div>
</div>
```

React: `<World.AboutHeader photo="…" name="…" greeting="Hi, I'm Raghavendra" role="Product designer · Bengaluru" />`.
