# Gate

The agent stops and asks: an amber-edged slab with the action, its target and the choices.

- `section.hl-slab.is-wait.hl-gate[role="alertdialog"]` with a head (the amber triangle, the question as an `h2.hl-slab__title`, and the step count), a body (one sentence on the consequence, then `hl-gate__target` with the path and `hl-diffstat`) and `hl-gate__actions`.
- The title is the question itself: "Replace RedisSessionStore with the token cache?" Put no label such as "Needs approval" above it; the triangle and the amber edge already say so.
- Actions, in order: Allow once (`hl-btn--light`), Show diff (`hl-btn--line`), then after a spacer Skip this step (`hl-btn--ghost`). Offer "Always allow" only where the person can undo it in settings.
- Say why the agent stopped in the person's terms: "You asked me to check before touching this."
- When a gate appears, move focus to its first action and call `Hardlight.ignite(gate)`. Never time a gate out; the agent waits.
