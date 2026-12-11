# Signal

State as one of three Bauhaus shapes plus a word: circle for the light, triangle for a person, square for failure.

`.hl-signal` · `.hl-glyph` · Status

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<span class="hl-signal" data-tone="run">
  <i class="hl-glyph" data-tone="run" aria-hidden="true"></i>
  Running
</span>
<span class="hl-signal" data-tone="wait">
  <i class="hl-glyph" data-tone="wait" aria-hidden="true"></i>
  Needs approval
</span>
<span class="hl-signal" data-tone="fail">
  <i class="hl-glyph" data-tone="fail" aria-hidden="true"></i>
  Failed
</span>
```

## Tones

| `data-tone` | shape | colour | meaning |
| --- | --- | --- | --- |
| `run` | circle with pulsing ring | `light` | Working now |
| `done` | circle | `light-soft` | Finished |
| `info` | circle | `dusk` | Neutral fact |
| `wait` | triangle | `amber` | Waiting on a person |
| `fail` | square | `flare` | Failed or removed |
| `idle` | outline ring | `ink-3` | Queued, not started |

Always pair `.hl-glyph` with a word, and set `aria-hidden="true"` on the glyph itself.

## More

Long-form usage: `components/Signal/README.md`.
