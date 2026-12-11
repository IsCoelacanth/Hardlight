# ToolSteps

A vertical list of what the agent did, is doing and is waiting on, joined by a thin line.

- `ol.hl-steps` > `li.hl-step[data-tone]` > `span.hl-step__g` (an `hl-glyph` with the same tone) + the text + `span.hl-step__m` (a duration, a diff count or a timer).
- States: `done`, `run` (add `aria-current="step"`), `wait`, `fail`, `idle`. The joining line lights between finished steps.
- Write each step as a past or present verb phrase with real numbers: "Rewrote authenticate() to verify bearer tokens", "+8 −4".
