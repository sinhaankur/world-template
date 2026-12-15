# SpeechBubble

What the avatar or a local says, floating above their head in a centred paper bubble.

## Use

- One short sentence, first person, max 250px wide (`size-bubble`): "Thanks for the ride.", "I can’t get down to the water from here." It fades in and out (opacity .2s).
- The avatar says what it is doing or why it can't; people in the city say one line each about where they are.
- Never put buttons or links in a bubble.

## Markup

```html
<span class="w-bubble">Ahoy! Wait for me.</span>
```

React: `<World.SpeechBubble>…</World.SpeechBubble>`; the consumer anchors it over the 3D figure.
