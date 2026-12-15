# Stamp

The passport vocabulary: a tilted outline stamp on an opened item, a round postmark and a dashed postage stamp on the back of a postcard.

## Use

- **Stamp** (`w-stamp`, rotated −6°): top-right of an opened work item: "Stamped · City · Year", UPPERCASE via CSS, in `coral-deep`.
- **Postmark** (`w-postmark`, 58px circle, rotated −12°): city and year on the back of a postcard.
- **Postage** (`w-postage`, 46×56, dashed `coral` on `coral-tint`): the place's name in its own script (ಧಾರವಾಡ, Ἀθῆναι), or a short glyph.
- Stamps only appear once the thing has been opened. Don't use them as decoration.

## Markup

```html
<span class="w-stamp">Stamped · Bengaluru · 2016</span>
<span class="w-postmark">Dharwad 1993</span>
<span class="w-postage">ಧಾರವಾಡ</span>
```

React: `World.Stamp`, `World.Postmark`, `World.Postage`, each takes its text as children.
