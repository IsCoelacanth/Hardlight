# Signal

State as one of three Bauhaus shapes plus a word: circle for the light, triangle for a person, square for failure.

| Tone | Shape | Colour | Means |
|---|---|---|---|
| `run` | circle with a pulsing ring | `light` | Working now |
| `done` | circle | `light-soft` | Finished |
| `info` | circle | `dusk` | Neutral fact: remote, read only |
| `wait` | triangle | `amber` | Waiting on a person |
| `fail` | square | `flare` | Failed or removed |
| `idle` | ring | `ink-3` | Queued, not started |

- `span.hl-signal[data-tone]` > `i.hl-glyph[data-tone]` + the word. Use `hl-glyph` alone inside steps, toasts and field help.
- Always pair the shape with a word. Shape and lightness carry the meaning, so it holds without colour.
