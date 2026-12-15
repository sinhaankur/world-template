# Chip

A pill of one to four words: a skill, a place to jump to, a suggested question, an industry, or what a chapter taught.

## Tones

- **sand** (default, `sand-100`): on paper. As a button it jumps somewhere ("Tanishq" opens that stop) and hovers to `coral-tint`.
- **paper** (`w-chip--paper`, with `shadow-hair`): the same chip when it sits on a `sand-100` card.
- **ask** (`w-chip--ask`, 9px 13px): suggested questions in the Ask panel, written as the visitor would ask them.
- **outline** (`w-chip--outline`, 1px `sand-400`): static facts such as industries; never clickable.
- **gain** (`w-chip--gain`, `sky-tint` / `sky-ink`): starts with "+ " and names what a timeline chapter taught. One per chapter.
- **choice** (`w-chip--choice`, 44px): a setup option; the picked one is `ink` with `is-on`.

## Markup

```html
<button class="w-chip" type="button">Tanishq</button>
<span class="w-chip w-chip--gain">+ Research, IA and flows</span>
```

React: `<World.Chip tone="paper" onClick={open}>easyHotel</World.Chip>`; with no `onClick` or `href` it renders a `<span>`.

## Rules

- Sentence case, no full stop; a question chip ends with "?".
- Don't mix more than two tones in one row.
