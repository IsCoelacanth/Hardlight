# Ground

The one backdrop every entity floats on: plain, near-black `void`, with no texture, gradient or light.

- Put `<div class="hl-ground" aria-hidden="true"></div>` once, as the first child of the page. Add `is-contained` to keep it inside a positioned parent, such as a preview or a window.
- Lay entities over it with `hl-stage` (a grid with a `space-3` gutter). The gutter is part of the design: the backdrop must show between every pair of slabs.
- The satin light (`--hl-satin`) is one soft, neutral band. It never shows on the ground. You see it only where a small transparent element bends it: the line button has it already, and `hl-glass` gives it to another control. It slides across on hover.
- Never put the light on the page, a slab, an empty state or any other large area. There it reads as a painted background, not as glass.
- `hl-horizon` (a light line over a textured sky and floor) is optional and never a default. Use it only when the person you are designing for asks for it by name.
- Do not place text directly on the ground except the window bar and empty-state copy. Everything else sits in a slab.
