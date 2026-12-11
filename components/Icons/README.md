# Icons

The icon set: 24px drawings with a 1.5 stroke, square caps and mitred corners, with the same hard corners as the slabs.

- `Hardlight.icons()` injects the sprite (it runs on load). Write `<svg class="hl-icon"><use href="#hl-i-search"/></svg>`. Sizes: default 16px, `is-20` for the rail, `is-12` inside tags and tabs.
- `Hardlight.icon(name, size)` returns the markup as a string; `Hardlight.iconNames` lists them.
- Icons take `currentColor`. They are always decorative (`aria-hidden`) beside a label, or the button carries an `aria-label`.
