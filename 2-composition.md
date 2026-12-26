# Composition

The page is a field, and the entities are objects placed on it. This comes from three sources: Bauhaus layout, light falling on black satin, and a retro-futurist instrument panel.

## Entities on one ground

- The ground is continuous. It runs under the title bar, between every slab and around the edges of the window. Never paint a panel background behind a group of slabs.
- Each slab is independent: it has its own edge, seam and shadow, and can be lit, waiting or igniting by itself.
- Gutters are always `space-3`. Outer padding is `space-3` in tools and `space-6` or more on marketing and empty screens.
- Size slabs by content and align their edges to each other on the 4px spacing scale. A slab must look placed, not floated.

## Bauhaus

- Prefer asymmetric balance: one large entity, one or two satellites, and open ground.
- Primary forms carry meaning: the circle, the triangle and the square (see Signal). Do not use them as decoration elsewhere.
- Registration marks (`has-marks`) can frame one hero slab per screen.

## Retro-futurism and satin

- Satin is the one scenic element: black cloth with a few long folds. The ground wears it dimmed, and an empty state, sign-in or onboarding screen may wear a closer fold (`hl-satin`) behind a `hero` title.
- The horizon (`hl-horizon`) is optional and never a default. Don't add it, or any grain or scratch texture, unless someone asks for it.
- Instruments (`hl-readout`, `hl-meter`, `hl-scan`) give the machine a dashboard. Use them for live numbers only.
- Keep the optimism: pale light, open space and clear numbers. Avoid dystopian clichés such as glitch effects, red alarms, noise and fake terminals.

## What Hardlight is not

- No glassmorphism and no blur behind surfaces. Slabs stay opaque and matte.
- No gradients on surfaces. Gradients exist only inside light (seams and sweeps) and in the satin of the ground.
- No pills, no rounded cards, and no bar down one side of a box. Diff rows are the one exception, because they are square and tile edge to edge.
- No labels above headings. A heading carries itself.
- No neon rainbow. Only `light` glows, with `amber` and `flare` as signals. Blue never fills a region.
