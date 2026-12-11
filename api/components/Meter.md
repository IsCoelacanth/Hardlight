# Meter

Context used, as a row of light cells with a bright head; it turns amber past the warning line.

`.hl-meter` · `Hardlight.meter()` · Instruments

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<div class="hl-meter" id="ctx-meter" data-max="128000" data-value="92000" data-warn="0.8" data-cells="24" aria-label="Context window">
  <div class="hl-meter__top">
    <span class="hl-label">Context</span>
    <span class="hl-meter__value">92k / 128k</span>
  </div>
  <span class="hl-meter__hint">I will summarise older turns at 120k.</span>
</div>
```

```js
Hardlight.init(); // wires every .hl-meter[data-max]

// Or wire directly and update values:
const m = Hardlight.meter(document.getElementById('ctx-meter'), {
  max: 128000,
  value: 92000,
  warnAt: 0.8,
  cells: 24
});
m.set(108000);
```

## Options (`MeterProps`) and handle (`MeterHandle`)

`Hardlight.meter(el, props?)` sets `role="meter"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`, draws `.hl-meter__cells` and returns a `MeterHandle`.

| option | type | note |
| --- | --- | --- |
| `max` | `number` | Maximum value. Also read from `data-max`. Default `100`. |
| `value` | `number` | Initial value. Also read from `data-value`. Default `0`. |
| `warnAt` | `number` | Fraction at which the meter turns amber. Also read from `data-warn`. Default `0.8`. |
| `cells` | `number` | Cell count. Also read from `data-cells`. Default `24`. |
| `format` | `(value: number, max: number) => string` | Formats `.hl-meter__value` and `aria-valuetext`. |
| `onChange` | `(value: number, fraction: number) => void` | Called after `set()`. |

`MeterHandle`: `set(value: number): void`, `readonly value: number`, `readonly max: number`.

## More

Long-form usage: `components/Meter/README.md`.
