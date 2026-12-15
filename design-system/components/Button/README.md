# Button

Buttons are short verb-first labels on a 12px-radius block: coral for the one action a view is for, ink for a strong second action, sand for everything else.

## Use

- **Primary** (`w-btn--primary`, coral with `on-coral` text): at most one per view. "Read my story", "Ride through it", "Next stamp · Bengaluru →", "Let's go", "Send".
- **Dark** (`w-btn--dark`, `ink` fill, `paper` text): Pause / Play in the career ride, the Match button in setup, a chosen choice.
- **Soft** (`w-btn--soft`, `sand-200`): the default for secondary actions — "Ask about it", "Walk here", "Read the back", "Back". Hover goes to `coral-tint`.
- **Link** (`w-btn--link`): a destructive or escape action said in a sentence, in `coral-deep` underlined: "Clear my details and go back to the sample".

Sizes: `md` (10px 14px, the default), `roomy` (11px 15px, actions under an opened item), `lg` (12px 18px at 15px, closing a dialog), `bar` (44px tall, weight 800, setup and forms; primary bar buttons get 20px sides).

## Markup

```html
<button class="w-btn w-btn--primary" type="button">Ride through it</button>
<a class="w-btn w-btn--soft w-btn--roomy" href="…" target="_blank" rel="noopener">Case study ↗</a>
```

React: `<World.Button variant="primary" size="roomy" onClick={…}>Walk here</World.Button>`; pass `href` to get a link.

## Rules

- Sentence case, verb first, no full stop. Add `→` only to "Next …" and `↗` only to links that leave the site.
- A disabled button drops to `opacity-disabled` (0.45); keep it in place rather than hiding it.
- Coral with white text is 4.2:1. It is the pages' own pair, fine for these 14px bold labels; don't set long or small text on coral.
