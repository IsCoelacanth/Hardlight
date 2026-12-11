# Switch

An on/off switch with a square thumb that ignites and a filament of light behind it.

- `button.hl-switch[role="switch"][aria-checked]` > `span.hl-switch__track` > `span.hl-switch__thumb`, then the label text. An optional `span.hl-switch__sub` gives the consequence.
- `Hardlight.init()` wires every switch; or call `Hardlight.switch(el, onChange)`. It fires `hl-change` with `{checked}`.
- The label names the setting, not the action: "Ask before editing files".
- A switch acts at once. When a change needs saving, use a checkbox in a form instead.
