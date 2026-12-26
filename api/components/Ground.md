# Ground

The one backdrop every entity floats on: plain, near-black `void`, with no texture, gradient or light.

`.hl-ground` · Foundations

## Use

Load `tokens.css` and `components/bundle.css`. Add `components/bundle.js` to switch themes at runtime via `Hardlight.theme`.

```html
<div class="hl-ground" aria-hidden="true"></div>
<main class="hl-stage">
  <section class="hl-slab">…</section>
</main>
```

Use `hl-ground is-contained` inside a positioned container (such as an `.hl-window`).

```js
Hardlight.theme.set('system'); // 'glass' | 'frost' | 'system'
Hardlight.theme.toggle();
```

## API (`ThemeApi`)

Exposed on `Hardlight.theme`:

| method | signature | note |
| --- | --- | --- |
| `set` | `(mode: 'glass' \| 'frost' \| 'system') => void` | Sets `data-theme` on `document.documentElement`; `'system'` tracks `prefers-color-scheme`. |
| `get` | `() => 'glass' \| 'frost'` | Returns the active theme. |
| `toggle` | `() => void` | Switches between `'glass'` and `'frost'`. |

`hl-satin` is optional: add it to a small transparent control to make it press in like satin. No component has it by default. Set `data-grain="off"` on the root element to remove the grain from the light button's glow.

## More

Long-form usage: `components/Ground/README.md`.
