# Meter

Context used, as a row of light cells with a bright head; it turns amber past the warning line.

- `div.hl-meter[data-max][data-value][data-warn][aria-label]` > `div.hl-meter__top` (an `hl-label` and `span.hl-meter__value`), plus an optional `span.hl-meter__hint`. The cells are drawn by `Hardlight.meter(el)` or `init()`.
- `data-warn` is a fraction (0.8 by default). `data-cells` sets the number of cells (24 by default).
- It sets `role="meter"`, `aria-valuenow` and `aria-valuetext`. `meter.set(n)` updates it.
- Past the warning line, the hint says what will happen next: "I will summarise older turns at 120k."
