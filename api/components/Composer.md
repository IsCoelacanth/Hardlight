# Composer

The prompt slab: a borderless textarea, attached context as tags, and a bar of tools with the light send button.

`.hl-composer` · Assistant

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js` (for icons, tooltips and the model menu).

```html
<form class="hl-composer">
  <div class="hl-composer__attach">
    <span class="hl-tag is-file is-light">
      src/auth.ts
      <button class="hl-tag__x" type="button" aria-label="Remove src/auth.ts">
        <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-x"/></svg>
      </button>
    </span>
  </div>
  <textarea class="hl-composer__input" aria-label="Prompt" placeholder="Ask Hardlight to edit or explain…"></textarea>
  <div class="hl-composer__bar">
    <button class="hl-btn hl-btn--ghost hl-btn--icon is-sm" type="button" aria-label="Attach context" data-tip="Attach context">
      <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-attach"/></svg>
    </button>
    <button class="hl-btn hl-btn--ghost is-sm" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="model-menu">
      <span class="hl-mark" aria-hidden="true"></span>
      Model
      <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-down"/></svg>
    </button>
    <span class="hl-spacer" aria-hidden="true"></span>
    <button class="hl-btn hl-btn--ghost hl-btn--icon is-sm" type="button" aria-label="Dictate" data-tip="Dictate">
      <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-mic"/></svg>
    </button>
    <button class="hl-btn hl-btn--light hl-btn--icon is-sm" type="submit" aria-label="Send" data-tip="Send">
      <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-send"/></svg>
    </button>
  </div>
</form>
```

```js
Hardlight.init(); // wires tooltips, icons and the model menu trigger
```

## API

No dedicated constructor; `Hardlight.init()` wires any menu triggers, tooltips and icons inside the bar. While the agent runs, swap the send button for a `type="button"` `.hl-btn--line` with the `stop` icon and label "Stop".

## More

Long-form usage: `components/Composer/README.md`.
