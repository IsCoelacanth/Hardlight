# Slab

An independent entity: a matte `slab` surface with an `edge`, a black `lift` shadow and a seam of light along its top.

**Markup.** `section.hl-slab` with optional `header.hl-slab__head`, `div.hl-slab__body` and `footer.hl-slab__foot`. Put an `hl-label` or `hl-slab__title` in the head; actions go after an `hl-spacer`.

**States**
- Resting: the default.
- `is-lit`: the entity that has focus or the agent's attention. Its edge turns `light-soft` and it gains `halation-1`. Keep one lit slab per window.
- `is-wait`: the agent stopped and needs a person. Amber edge and `halation-amber`.
- `is-well`: a recessed area inside another slab, with no seam and no lift.
- `has-marks`: Bauhaus registration marks at the corners. Use on one hero slab per screen at most.
- `is-frame`: the outermost frame, with `r-frame` corners.

**Motion.** Call `Hardlight.ignite(el)` when a slab first appears; its edge flashes `light-core` and the seam traces outward over `dur-ignite`.

Never nest a slab in a slab. Inside a slab, divide with `edge` seams or an `is-well` area.
