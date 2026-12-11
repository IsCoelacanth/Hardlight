# Segmented

One choice from two to five options, shown side by side with a lit rail under the current one.

`.hl-seg` · `Hardlight.segmented()` · Inputs

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`.

```html
<div class="hl-seg" id="mode-seg" role="radiogroup" aria-label="Agent mode">
  <button class="hl-seg__opt" type="button" role="radio" aria-checked="true" data-value="ask">Ask</button>
  <button class="hl-seg__opt" type="button" role="radio" aria-checked="false" data-value="plan">Plan</button>
  <button class="hl-seg__opt" type="button" role="radio" aria-checked="false" data-value="act">Act</button>
</div>
```

```js
Hardlight.init(); // wires every .hl-seg[role="radiogroup"]

// Or wire directly with a callback:
const seg = Hardlight.segmented(document.getElementById('mode-seg'), {
  onChange(value, index) { console.log(value, index); }
});
seg.set('plan');
```

## Options (`SegmentedProps`) and handle (`SegmentedHandle`)

`Hardlight.segmented(el, props?)` manages roving `tabindex`, arrow keys, Home and End, and returns a `SegmentedHandle`.

| option | type | note |
| --- | --- | --- |
| `onChange` | `(value: string, index: number) => void` | Called when the selected option changes. |

`SegmentedHandle`: `set(value: string, fire?: boolean): void`, `readonly value: string`.

## More

Long-form usage: `components/Segmented/README.md`.
