# AskBox

The Ask panel's conversation: suggested questions, the thread, and an input with Send.

## Use

- Always say, above the box, that an AI answers and from what ("using only my résumé and case notes"), and that it can be wrong.
- Two or three suggested questions as ask chips, written the way a visitor would ask.
- The visitor's messages are right-aligned `ink` bubbles with `paper` text; answers are left-aligned `sand-100`. While waiting, show "Thinking…" in `ink-soft`.
- Send is disabled (`opacity-disabled`) until there is text; Enter sends.

## Markup

```html
<div class="w-thread">
  <div class="w-msg w-msg--me"><span>Where did your story start?</span></div>
  <div class="w-msg"><span>…</span></div>
</div>
<div class="w-askbar"><input class="w-input" placeholder="Ask about my work" aria-label="Your question"><button class="w-btn w-btn--primary">Send</button></div>
```

React: `<World.AskBox messages={[{text, me:true}]} suggestions={[…]} busy={busy} onSend={ask} />`. The consumer calls the model and appends replies.
