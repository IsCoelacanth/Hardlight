# Scanline

Progress as one line of light: a sweep when the length is unknown, a filling line with a bright tip when it is known.

- `div.hl-scan[role="progressbar"][aria-label]`. Indeterminate: add `is-sweep`. Determinate: put `i.hl-scan__fill` inside and call `Hardlight.scan(el).set(0.42)` (also `Hardlight.scanline`).
- Place the percentage beside it in `hl-step__m` style, never on the line.
