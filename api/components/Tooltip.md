# Tooltip

A one-line label for icon buttons, with optional keys, shown on hover and focus.

`[data-tip]` · `Hardlight.tooltips()` · Overlays

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<button class="hl-btn hl-btn--ghost hl-btn--icon" type="button" aria-label="History" data-tip="History" data-tip-kbd="⌘ K" data-tip-place="top">
  <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-clock"/></svg>
</button>
```

```js
Hardlight.init();      // calls Hardlight.tooltips() once
// Or directly:
Hardlight.tooltips();
```

## Attributes and API

| attribute or method | note |
| --- | --- |
| `data-tip` | Tooltip label text. Always keep an `aria-label` on icon-only controls too. |
| `data-tip-kbd` | Space-separated shortcut keys rendered as `.hl-kbd` keycaps. |
| `data-tip-place` | Placement: `'top'` (default), `'bottom'` or `'right'`. |
| `Hardlight.tooltips()` | Installs delegated hover, focus and Esc listeners (idempotent). |

Tooltips remain visible when hovered (WCAG 1.4.13), preserve any existing `aria-describedby` tokens on the trigger and hide on Esc.

## More

Long-form usage: `components/Tooltip/README.md`.
