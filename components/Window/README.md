# Window

An application frame: a title bar and a stage of entities on the ground, as rail, editor and agent slabs.

- `div.hl-window` holds an `hl-ground is-contained`, an `hl-window__bar` (window lights, an `hl-omni`, a status `hl-signal`) and a `div.hl-window__body` grid.
- The body grid (`.hl-window__body`) uses `space-3` gaps so the backdrop shows between every entity. Columns are content-led: a 48px `hl-rail`, then the editor and the agent.
- Exactly one slab is `is-lit`: whichever the person is working in, or the agent while it runs.
- The composer is its own entity under the agent slab, not a box inside it. Slabs never nest.
- Below 720px wide, `.hl-window__body` collapses to a single entity: mark each switchable entity with `data-pane` and set `data-active="true"` on the active pane when switching with the rail.
- `hl-lights` are square, not round: Hardlight keeps circles for signals.
