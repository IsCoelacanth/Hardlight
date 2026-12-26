# Ground

The one backdrop every entity floats on: plain, near-black `void`, with no texture, gradient or light.

- Put `<div class="hl-ground" aria-hidden="true"></div>` once, as the first child of the page. Add `is-contained` to keep it inside a positioned parent, such as a preview or a window.
- Lay entities over it with `hl-stage` (a grid with a `space-3` gutter). The gutter is part of the design: the backdrop must show between every pair of slabs.
- Satin belongs to buttons, never to the ground. A line button shows nothing at rest, gives like a satin sheet under the pointer on hover, and sinks deeper on click. `hl-satin` gives another small transparent control the same touch.
- Never put satin on the page, a slab, an empty state or any other large area. There it reads as a painted background.
- `hl-horizon` (a light line over a textured sky and floor) is optional and never a default. Use it only when the person you are designing for asks for it by name.
- Do not place text directly on the ground except the window bar and empty-state copy. Everything else sits in a slab.
