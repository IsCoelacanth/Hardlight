# Composition

The page is a field, and the entities are objects placed on it. This comes from three sources: Bauhaus layout, light seen through old glass, and a retro-futurist instrument panel.

## Entities on one ground

- The ground is continuous. It runs under the title bar, between every slab and around the edges of the window. Never paint a panel background behind a group of slabs.
- Each slab is independent: it has its own edge, seam and shadow, and can be lit, waiting or igniting by itself.
- Gutters are always `space-3`. Outer padding is `space-3` in tools and `space-6` or more on marketing and empty screens.
- Size slabs by content and align their edges to each other on the 4px spacing scale. A slab must look placed, not floated.

## Bauhaus

- Prefer asymmetric balance: one large entity, one or two satellites, and open ground.
- Primary forms carry meaning: the circle, the triangle and the square (see Signal). Do not use them as decoration elsewhere.
- Registration marks (`has-marks`) can frame one hero slab per screen.

## Retro-futurism and weathered glass

- The horizon (`hl-horizon`) is the one scenic element: a line of light over wet glass, no grid. Use it for empty states, sign-in and onboarding, with a `hero` title above the line.
- Instruments (`hl-readout`, `hl-meter`, `hl-scan`) give the machine a dashboard. Use them for live numbers only.
- Keep the optimism: pale light, open space and clear numbers. Avoid dystopian clichés such as glitch effects, red alarms, noise and fake terminals.

## What Hardlight is not

- No glassmorphism and no blur behind surfaces. The glass is the ground, not the slabs: slabs stay opaque and matte.
- No gradients on surfaces. Gradients exist only inside light: seams, sweeps and the horizon.
- No pills, no rounded cards, and no bar down one side of a box. Diff rows are the one exception, because they are square and tile edge to edge.
- No labels above headings. A heading carries itself.
- No neon rainbow. Only `light` glows, with `amber` and `flare` as signals. Blue never fills a region.
