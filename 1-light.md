# Light and halation

Light in Hardlight behaves like light on film: a hot core, a coloured halo and a wide, blue scatter. These three layers are always built the same way.

## The three layers

| Layer | Token | Where it goes |
|---|---|---|
| Core | `light-core` | The 1px line itself: the focus ring, a seam, the head of a meter, a switch thumb that is on |
| Halo | `halo` (`light` at 35%) | A 6–14px blur hugging the core |
| Scatter | `halo-far` (`light` at 11%) | A 22–96px blur that lifts the smoked glass around it |

- Compose them in shadows exactly as the `halation-*` tokens do: a 1px spread ring, then the halo, then the scatter. Never use an offset; light has no direction.
- Text glow (`hl-glow`) uses the halo and scatter only. Use it on `hero` and on readouts. Never use it on body text.
- Flare and amber have their own halos (`flare-halo`, `amber-halo`) and no scatter. Warnings stay local; only the brand light fills the room.

## Grain

- Where light fades off, it is never perfectly smooth. A fine, dense dither of `light-core`, half a pixel per grain, at `grain-strength`, is cut into the outer ring of each glow: around the light button, either side of the horizon line, and in the backdrop's pools of light.
- It sits behind the emitter and is masked to the falloff only, so fills, text and matte surfaces never carry it. It should read like light falling off a diffuse surface: you should have to look for it.
- Keep it at or below 0.2 in a working tool; it should read as texture in the glow, never as noise. Set `data-grain="off"` on the root for screenshots that will be compressed hard.

## Hard surface, soft light

- Surfaces never glow. A slab is matte: its only light is the seam along its top edge, a 1px gradient that fades out before the corners.
- Shadows under surfaces are pure black (`lift`, `lift-high`). Light and shadow never mix: no coloured drop shadows, no black glows.
- The contrast between the two is the style. If a screen looks soft, remove glow until the slabs read as solid again.

## Budget

- One `halation-2` at rest per view: the primary button.
- One lit slab (`is-lit`) per window.
- `halation-3` only happens in response to something: hover on the light button, or ignition.
- Backdrop light pools (`halo-far`) sit behind the glass at the top right and the bottom left, and nowhere else. The weathering in the glass catches them; nothing else on the ground glows.

## Light by day

- In Frost the light cannot out-shine the page, so it deepens instead: `light` becomes a teal that holds 4.6:1 on paper, and `light-core` is the darkest point of a line, not the brightest.
- Halation keeps the same three layers and the same budget. It reads as a soft coloured bloom around the light, never as a dark shadow.
- Text glow (`hl-glow`) drops to the halo alone, so display type stays crisp on a pale ground.
- The backdrop's pools of light become daylight: white bloom through the frosted glass, with the weathering drawn in graphite.
