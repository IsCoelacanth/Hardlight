# Ground

The one backdrop every entity floats on: black satin over `void`, with a few long, soft folds and no grain.

- Put `<div class="hl-ground" aria-hidden="true"></div>` once, as the first child of the page. Add `is-contained` to keep it inside a positioned parent, such as a preview or a window.
- Lay entities over it with `hl-stage` (a grid with a `space-3` gutter). The gutter is part of the design: the backdrop must show between every pair of slabs.
- The satin (`--hl-satin`) is one inline SVG, stretched to fit. Each fold is a thin highlight, a slow fall-off below it and, in Glass, shade above it. It is neutral: no blue, no grain and no scratches. In Frost it is pearl, with no shade, so small text keeps its contrast.
- Keep it quiet. On the ground the folds are dimmed so that small text passes 4.5:1 anywhere on it.
- `hl-satin` puts the same cloth, closer to the light, on one scenic surface, such as sign-in. `hl-empty` has it already.
- `hl-horizon` (a light line over a textured sky and floor) is optional and never a default. Use it only when the person you are designing for asks for it by name.
- Do not place text directly on the ground except the window bar and empty-state copy. Everything else sits in a slab.
