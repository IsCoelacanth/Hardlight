# Tabs

Editor tabs: flat cells on `slab-2`, with a 2px light bar along the top of the current tab.

`.hl-tabs` · `Hardlight.tabs()` · Navigation

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<div class="hl-tabs" id="editor-tabs" role="tablist" aria-label="Open files">
  <button class="hl-tab" type="button" role="tab" aria-selected="true" aria-controls="panel-auth">
    <span class="hl-tab__kind">TS</span>
    auth.ts
    <span class="hl-tab__flag" aria-label="Modified">M</span>
    <span class="hl-tab__close" aria-hidden="true">
      <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-x"/></svg>
    </span>
  </button>
  <button class="hl-tab" type="button" role="tab" aria-selected="false" aria-controls="panel-spec">
    <span class="hl-tab__kind">TS</span>
    auth.spec.ts
    <span class="hl-tab__close" aria-hidden="true">
      <svg class="hl-icon is-12" aria-hidden="true"><use href="#hl-i-x"/></svg>
    </span>
  </button>
</div>
<div class="hl-tabpanel" id="panel-auth" role="tabpanel">…</div>
<div class="hl-tabpanel" id="panel-spec" role="tabpanel" hidden>…</div>
```

```js
Hardlight.init(); // wires every .hl-tabs[role="tablist"]

// Or wire directly with a callback:
const tabs = Hardlight.tabs(document.getElementById('editor-tabs'), {
  onChange(tab, index) { console.log(tab.textContent.trim(), index); }
});
tabs.select(1);
```

## Options (`TabsProps`) and API

`Hardlight.tabs(el, props?)` returns `{ select(index: number): void }`. Delegated event listeners support adding and removing tabs dynamically without re-initialising. Clicking `.hl-tab__close` or pressing Delete fires a bubbling `hl-close` `CustomEvent` with `{ detail: { index } }`.

| option | type | note |
| --- | --- | --- |
| `onChange` | `(tab: HTMLElement, index: number) => void` | Called when the active tab changes. |

## More

Long-form usage: `components/Tabs/README.md`.
