# Button

Four kinds of button: emissive light, hairline line, ghost and flare.

`.hl-btn` · Actions

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<button class="hl-btn hl-btn--light" type="button">Apply changes</button>
<button class="hl-btn hl-btn--line" type="button">Show diff</button>
<button class="hl-btn hl-btn--ghost" type="button" aria-pressed="false">Wrap lines</button>
<button class="hl-btn hl-btn--flare" type="button">Discard branch</button>

<button class="hl-btn hl-btn--light is-busy" type="button" aria-busy="true" aria-disabled="true">Running tests</button>

<button class="hl-btn hl-btn--ghost hl-btn--icon is-sm" type="button" aria-label="Copy" data-tip="Copy">
  <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-copy"/></svg>
</button>
```

## Classes and states

| class or attribute | note |
| --- | --- |
| `.hl-btn--light` | Primary action fill with `halation-2` at rest. One per view. |
| `.hl-btn--line` | Secondary action with `rim` border. |
| `.hl-satin` | Optional, with `.hl-btn--line`: presses in like satin on hover, deeper on click; `bundle.js` puts the dent under the pointer. |
| `.hl-btn--ghost` | Quiet toolbar action; set `aria-pressed="true"` for a lit toggle. |
| `.hl-btn--flare` | Destructive action. |
| `.is-sm`, `.is-lg` | 26px and 40px heights (default 32px). |
| `.hl-btn--icon` | Square icon-only button; requires `aria-label` and `data-tip`. |
| `.is-busy` | Sweeping underline indicator; pair with `aria-busy="true" aria-disabled="true"`. |

## More

Long-form usage: `components/Button/README.md`.
