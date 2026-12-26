# Button

Four kinds of button: emissive light, hairline line, ghost and flare.

| Kind | Class | Use |
|---|---|---|
| Light | `hl-btn hl-btn--light` | The one action the view exists for: send, apply, allow. One per view. |
| Line | `hl-btn hl-btn--line` | Secondary actions. Lights up on hover. Add `hl-satin` only if someone asks for it: the button then dents like satin under the pointer. |
| Ghost | `hl-btn hl-btn--ghost` | Toolbars and quiet actions. With `aria-pressed="true"` it shows the lit toggle state. |
| Flare | `hl-btn hl-btn--flare` | Destructive actions. Ask twice or offer Undo. |

- Sizes: `is-sm` (26px), default (32px), `is-lg` (40px). Icon-only: add `hl-btn--icon`, an `aria-label` and a `data-tip`.
- Labels are verbs in sentence case: "Apply changes", "Allow once", "Discard branch".
- `is-busy` draws a moving light under the label and blocks clicks; pair it with `aria-busy="true"` and `aria-disabled="true"` on the `<button>` so keyboard users cannot re-trigger the action, and keep the label in the present tense ("Running tests").
- Disabled buttons drop all light and use `ink-off` on an `edge` border.
