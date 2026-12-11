# Ground

The one backdrop every entity floats on: a pane of smoked, weathered glass over `void`, with two pools of `halo-far` light behind it.

- Put `<div class="hl-ground" aria-hidden="true"></div>` once, as the first child of the page. Add `is-contained` to keep it inside a positioned parent, such as a preview or a window.
- Lay entities over it with `hl-stage` (a grid with a `space-3` gutter). The gutter is part of the design: the backdrop must show between every pair of slabs.
- The glass is drawn in CSS from four layers, front to back: hairline scratches, rain drips, fine grain and milky weathering. It needs no images and tiles seamlessly at any size.
- `hl-horizon` is the scenic variant: a weathered sky, a `light-core` horizon line and a floor of wet glass reflecting it. Build it from `hl-horizon__sky`, `hl-horizon__floor` and `hl-horizon__line`. Use it for empty states, onboarding and sign-in only, never behind working UI.
- Do not place text directly on the ground except the window bar and empty-state copy. Everything else sits in a slab.
