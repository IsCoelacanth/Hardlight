# Switch

An on/off switch with a square thumb that ignites and a filament of light behind it.

`.hl-switch` · `Hardlight.switch()` · Inputs

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<button class="hl-switch" id="ask-switch" type="button" role="switch" aria-checked="true">
  <span class="hl-switch__track" aria-hidden="true">
    <span class="hl-switch__thumb"></span>
  </span>
  <span>
    Ask before editing files
    <span class="hl-switch__sub">Pause at a gate before writing changes.</span>
  </span>
</button>
```

```js
Hardlight.init(); // wires every .hl-switch[role="switch"]

// Or wire directly with a callback:
const sw = Hardlight.switch(document.getElementById('ask-switch'), (checked, el) => {
  console.log(checked, el);
});
sw.set(false);
```

## API (`SwitchHandle`)

`Hardlight.switch(el, onChange?)` toggles `aria-checked`, dispatches a bubbling `hl-change` `CustomEvent` with `{ detail: { checked } }` and returns a `SwitchHandle`:

| member | type | note |
| --- | --- | --- |
| `set` | `(on: boolean) => void` | Updates `aria-checked` programmatically. |
| `checked` | `readonly boolean` | Current checked state. |

## More

Long-form usage: `components/Switch/README.md`.
