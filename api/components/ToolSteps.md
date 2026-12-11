# ToolSteps

A vertical list of what the agent did, is doing and is waiting on, joined by a thin line.

`.hl-steps` · Assistant

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<ol class="hl-steps">
  <li class="hl-step" data-tone="done">
    <span class="hl-step__g"><i class="hl-glyph" data-tone="done" aria-hidden="true"></i></span>
    <span>Read src/auth.ts and 2 tests</span>
    <span class="hl-step__m">1.2 s</span>
  </li>
  <li class="hl-step" data-tone="run" aria-current="step">
    <span class="hl-step__g"><i class="hl-glyph" data-tone="run" aria-hidden="true"></i></span>
    <span>Rewriting authenticate() to verify bearer tokens</span>
    <span class="hl-step__m">+8 −4</span>
  </li>
  <li class="hl-step" data-tone="idle">
    <span class="hl-step__g"><i class="hl-glyph" data-tone="idle" aria-hidden="true"></i></span>
    <span>Run unit tests</span>
    <span class="hl-step__m">Queued</span>
  </li>
</ol>
```

Use `data-tone` values `done`, `run`, `wait`, `fail` or `idle`, and set `aria-current="step"` on the active `run` step.

## More

Long-form usage: `components/ToolSteps/README.md`.
