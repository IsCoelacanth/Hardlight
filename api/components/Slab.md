# Slab

An independent entity: a matte `slab` surface with an `edge`, a black `lift` shadow and a seam of light along its top.

`.hl-slab` · `Hardlight.ignite()` · Surfaces

## Use

Load `tokens.css` and `components/bundle.css`. Add `components/bundle.js` to flash a slab on arrival with `Hardlight.ignite()`.

```html
<section class="hl-slab is-lit" id="editor-slab" aria-labelledby="editor-title">
  <header class="hl-slab__head">
    <h2 class="hl-slab__title" id="editor-title">Editor</h2>
    <span class="hl-spacer" aria-hidden="true"></span>
    <span class="hl-label">TypeScript</span>
  </header>
  <div class="hl-slab__body">
    <p>Slab contents sit here. Never nest a slab inside another slab.</p>
  </div>
  <footer class="hl-slab__foot">
    <span class="hl-label">2 changes</span>
  </footer>
</section>
```

```js
Hardlight.ignite(document.getElementById('editor-slab'));
```

## API and modifiers

| member or class | note |
| --- | --- |
| `Hardlight.ignite(el)` | Flashes the edge in `light-core` and traces the top seam outward over `dur-ignite`. No-op under reduced motion. |
| `.is-lit` | Active slab (`light-soft` edge and `halation-1`). Keep one per window. |
| `.is-wait` | Waiting on a person (amber edge and `halation-amber`). |
| `.is-well` | Recessed area inside a slab with no seam and no lift. |
| `.has-marks` | Bauhaus corner registration marks. One hero slab per screen at most. |
| `.is-frame` | Outermost frame using `r-frame` corners. |

## More

Long-form usage: `components/Slab/README.md`.
