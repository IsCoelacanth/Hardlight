# Tag

A small mono label in a hairline box, for kinds, states and context items.

`.hl-tag` · Status

## Use

Load `tokens.css` and `components/bundle.css` (plus `components/bundle.js` if using `#hl-i-x` from the icon sprite). Markup and CSS only; no JS required.

```html
<span class="hl-tag">Read only</span>
<span class="hl-tag is-amber">Modified</span>
<span class="hl-tag is-flare">Conflict</span>

<span class="hl-tag is-file is-light">
  src/auth.ts
  <button class="hl-tag__x" type="button" aria-label="Remove src/auth.ts">
    <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-x"/></svg>
  </button>
</span>
```

## Classes

| class | note |
| --- | --- |
| `.is-light`, `.is-amber`, `.is-flare` | Tones for selected/in-context, modified/waiting and conflict states. |
| `.is-file` | Monospace styling that preserves filename case. |
| `.hl-tag__x` | Remove button inside a tag; always provide `type="button"` and a specific `aria-label`. |

## More

Long-form usage: `components/Tag/README.md`.
