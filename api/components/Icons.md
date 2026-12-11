# Icons

The icon set: 24px drawings with a 1.5 stroke, square caps and mitred corners, with the same hard corners as the slabs.

`.hl-icon` · `Hardlight.icons()` · Foundations

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`. The sprite injects automatically on load (or via `Hardlight.icons()`).

```html
<svg class="hl-icon" aria-hidden="true"><use href="#hl-i-search"/></svg>
<svg class="hl-icon is-20" aria-hidden="true"><use href="#hl-i-files"/></svg>
<svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-x"/></svg>
```

```js
Hardlight.icons(); // idempotent sprite injection
const markup = Hardlight.icon('search', 16);
const names = Hardlight.iconNames;
```

## API

| member | signature | note |
| --- | --- | --- |
| `Hardlight.icons` | `() => void` | Injects the hidden `#hl-sprite` SVG symbol sheet into the document. |
| `Hardlight.icon` | `(name: string, size?: 12 \| 16 \| 20) => string` | Returns `<svg class="hl-icon…" aria-hidden="true"><use href="#hl-i-…"/></svg>`. |
| `Hardlight.iconNames` | `readonly string[]` | Lists every icon name in the sprite. |

## More

Long-form usage: `components/Icons/README.md`.
