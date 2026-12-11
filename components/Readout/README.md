# Readout

Instrument numbers: wide mono digits in `light` with a glow, inside a scanlined `well`.

- `div.hl-readout` > `span.hl-label[id]` + `span.hl-readout__v`, with an optional `span.hl-readout__u` for the unit.
- Use it for live figures people glance at: elapsed time, tokens, latency. Not for prose numbers or tables.
- A live readout needs `role="timer"` or `aria-live="off"`; do not announce every tick.
