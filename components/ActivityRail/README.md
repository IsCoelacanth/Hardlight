# ActivityRail

The vertical tool rail on the window's left edge: 36px icon buttons in a 48px slab.

- `nav.hl-rail[aria-label]` > `button.hl-rail__btn` with an `aria-label`, a `data-tip` and `data-tip-place="right"`.
- The current tool has `aria-current="page"`: its icon turns `light` and a light bar glows on the rail's edge.
- Counts go in `span.hl-rail__badge` (light fill, `on-light` text); put the count in the button's label too.
- Settings and account sit at the bottom, after an `hl-spacer` and an `hl-rail__sep`.
