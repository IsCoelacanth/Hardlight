# Readout

Instrument numbers: wide mono digits in `light` with a glow, inside a scanlined `well`.

`.hl-readout` · Instruments

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<div class="hl-readout" role="timer" aria-live="off" aria-labelledby="elapsed-label">
  <span class="hl-label" id="elapsed-label">Elapsed</span>
  <span class="hl-readout__v">04.2<span class="hl-readout__u">s</span></span>
</div>
```

Use `role="timer"` or `aria-live="off"` on live readouts so screen readers do not announce every tick.

## More

Long-form usage: `components/Readout/README.md`.
