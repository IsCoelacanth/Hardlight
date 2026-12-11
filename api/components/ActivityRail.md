# ActivityRail

The vertical tool rail on the window's left edge: 36px icon buttons in a 48px slab.

`.hl-rail` · Navigation

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js` (for icons and tooltips).

```html
<nav class="hl-rail" aria-label="Workspace tools">
  <button class="hl-rail__btn" type="button" aria-label="Files" aria-current="page" data-tip="Files" data-tip-place="right">
    <svg class="hl-icon is-20" aria-hidden="true"><use href="#hl-i-files"/></svg>
  </button>
  <button class="hl-rail__btn" type="button" aria-label="Source control, 3 changes" data-tip="Source control" data-tip-place="right">
    <svg class="hl-icon is-20" aria-hidden="true"><use href="#hl-i-branch"/></svg>
    <span class="hl-rail__badge" aria-hidden="true">3</span>
  </button>
  <span class="hl-spacer" aria-hidden="true"></span>
  <span class="hl-rail__sep" aria-hidden="true"></span>
  <button class="hl-rail__btn" type="button" aria-label="Settings" data-tip="Settings" data-tip-place="right">
    <svg class="hl-icon is-20" aria-hidden="true"><use href="#hl-i-sliders"/></svg>
  </button>
</nav>
```

```js
Hardlight.init(); // injects the icon sprite and enables data-tip tooltips
```

## API

No dedicated constructor; `Hardlight.init()` wires tooltips (`data-tip`) and injects the icon sprite. Manage active state with `aria-current="page"` or `aria-pressed="true"` on the button.

## More

Long-form usage: `components/ActivityRail/README.md`.
