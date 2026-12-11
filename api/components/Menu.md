# Menu

A popup of actions on a slab: items light from the left on hover and focus; destructive items flare.

`.hl-menu` · `Hardlight.menu()` · Overlays

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<button class="hl-btn hl-btn--line" type="button" id="actions-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="actions-menu" data-align="end">
  Actions
  <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-down"/></svg>
</button>

<div class="hl-menu" id="actions-menu" role="menu" aria-label="Actions" hidden>
  <div class="hl-label hl-menu__label">File</div>
  <button class="hl-menu__item" type="button" role="menuitem">
    <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-copy"/></svg>
    Copy path
    <span class="hl-kbds"><kbd class="hl-kbd">⌥</kbd><kbd class="hl-kbd">⌘</kbd><kbd class="hl-kbd">C</kbd></span>
  </button>
  <button class="hl-menu__item" type="button" role="menuitemcheckbox" aria-checked="true">
    Wrap lines
  </button>
  <div class="hl-menu__sep" role="separator"></div>
  <button class="hl-menu__item is-flare" type="button" role="menuitem">
    <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-trash"/></svg>
    Discard branch
  </button>
</div>
```

```js
Hardlight.init(); // wires every [aria-haspopup="menu"][aria-controls] trigger

// Or wire a single menu with options:
const m = Hardlight.menu(
  document.getElementById('actions-btn'),
  document.getElementById('actions-menu'),
  { align: 'end', onSelect(item) { console.log(item.textContent.trim()); } }
);
```

## Options (`MenuProps`) and API

`Hardlight.menu(trigger, menu, props?)` returns `{ open(): void; close(returnFocus?: boolean): void }`.

| option | type | note |
| --- | --- | --- |
| `align` | `'start' \| 'end'` | Horizontal edge relative to trigger. `init()` reads `data-align`. Default `'start'`. |
| `onSelect` | `(item: HTMLElement) => void` | Called when a menu item is chosen. |

`Hardlight.closePopups(returnFocus?: boolean)` closes any open menu. Add `.is-inline` to render a menu in place for documentation.

## More

Long-form usage: `components/Menu/README.md`.
