# Toast

A short report in the corner: a glyph, one sentence, an optional action, and a lit seam along the top.

`Hardlight.toast()` · Overlays

## Use

Load `tokens.css`, `components/bundle.css` and `components/bundle.js`. Toasts are created imperatively by `Hardlight.toast()`.

```js
const dismiss = Hardlight.toast('Applied 4 changes to auth.ts', {
  tone: 'done',
  action: 'Undo',
  onAction() { console.log('Undoing changes'); }
});

// Failure toast (announced in a separate assertive role="alert" region):
Hardlight.toast('2 tests failed in orders.spec.ts', { tone: 'fail', ms: 0 });
```

## Options (`ToastProps`) and API

`Hardlight.toast(message, props?)` returns a `dismiss()` function (`() => void`). Auto-dismiss pauses while hovered or focused. Polite tones mount in a `role="status"` live region; `fail` toasts mount in a separate assertive `role="alert"` region.

| option | type | note |
| --- | --- | --- |
| `tone` | `'run' \| 'done' \| 'wait' \| 'fail' \| 'info'` | Glyph and top-seam tone. Default `'done'`. |
| `action` | `string` | Label of an optional action button, such as `"Undo"`. |
| `onAction` | `() => void` | Called when the action button is pressed. |
| `ms` | `number` | Milliseconds before auto-dismiss. `0` keeps it until dismissed. Default `5000`, or `8000` when `action` is set. |

## More

Long-form usage: `components/Toast/README.md`.
