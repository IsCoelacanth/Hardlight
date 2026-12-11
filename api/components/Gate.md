# Gate

The agent stops and asks: an amber-edged slab with the action, its target and the choices.

`.hl-gate` · Assistant

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js` (to ignite the gate on arrival).

```html
<section class="hl-slab is-wait hl-gate" role="alertdialog" aria-labelledby="gate-title" aria-describedby="gate-desc">
  <header class="hl-slab__head">
    <i class="hl-glyph" data-tone="wait" aria-hidden="true"></i>
    <h2 class="hl-slab__title" id="gate-title">Replace RedisSessionStore with the token cache?</h2>
    <span class="hl-step__m">Step 3 of 5</span>
  </header>
  <div class="hl-slab__body">
    <p id="gate-desc">You asked me to check before touching session storage.</p>
    <div class="hl-gate__target">
      <span class="hl-gate__path">src/auth/session.ts</span>
      <span class="hl-diffstat"><span class="is-add">+8</span> <span class="is-del">−4</span></span>
    </div>
  </div>
  <div class="hl-gate__actions">
    <button class="hl-btn hl-btn--light" type="button">Allow once</button>
    <button class="hl-btn hl-btn--line" type="button">Show diff</button>
    <span class="hl-spacer" aria-hidden="true"></span>
    <button class="hl-btn hl-btn--ghost" type="button">Skip this step</button>
  </div>
</section>
```

```js
const gate = document.querySelector('.hl-gate');
Hardlight.ignite(gate);
gate.querySelector('.hl-btn--light').focus();
```

## API

| method | signature | note |
| --- | --- | --- |
| `Hardlight.ignite` | `(el: HTMLElement) => void` | Flashes the edge and traces the seam outward. No-op under reduced motion. |

Move focus to the primary action when a gate appears, and never time a gate out.

## More

Long-form usage: `components/Gate/README.md`.
