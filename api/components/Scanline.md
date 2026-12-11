# Scanline

Progress as one line of light: a sweep when the length is unknown, a filling line with a bright tip when it is known.

`.hl-scan` · `Hardlight.scan()` · Instruments

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<div class="hl-scan is-sweep" role="progressbar" aria-label="Indexing workspace"></div>

<div class="hl-scan" id="test-progress" role="progressbar" aria-label="Running tests" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42">
  <i class="hl-scan__fill" aria-hidden="true"></i>
</div>
```

```js
const bar = Hardlight.scan(document.getElementById('test-progress'));
// Alias: Hardlight.scanline(el)
bar.set(0.42);  // determinate fraction in [0, 1]
bar.sweep();    // switch back to indeterminate sweep
```

## API (`ScanHandle`)

`Hardlight.scan(el)` and its alias `Hardlight.scanline(el)` return a `ScanHandle`:

| method | signature | note |
| --- | --- | --- |
| `set` | `(fraction: number) => void` | Sets `--v` (clamped to `0`–`1`), removes `is-sweep` and updates `aria-valuenow`. |
| `sweep` | `() => void` | Switches to indeterminate `is-sweep` mode and removes `.hl-scan__fill`. |

## More

Long-form usage: `components/Scanline/README.md`.
