# Message

Chat turns: a person speaks from a raised slab on the right; the agent speaks directly on the surface.

- Wrap turns in `div.hl-thread`. Person: `div.hl-msg.hl-msg--user`. Agent: `div.hl-msg` with an optional `hl-msg__who` (the `hl-mark` and an `hl-label`) and `hl-msg__meta` (what it read, how long it thought, actions).
- Inline code, files and symbols use `code.hl-code`.
- `Hardlight.stream(el, text)` writes agent text word by word with a light caret; it skips straight to the end under reduced motion.
