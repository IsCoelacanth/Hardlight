# Composer

The prompt slab: a borderless textarea, attached context as tags, and a bar of tools with the light send button.

- `form.hl-composer` > optional `hl-composer__attach` (file tags) + `textarea.hl-composer__input` + `div.hl-composer__bar`.
- The bar holds, in order: add context, the model menu (a ghost button with the `hl-mark`), an `hl-spacer`, dictate, and send (`hl-btn--light hl-btn--icon is-sm`).
- While the agent runs, swap send for a line button with the `stop` icon and the label "Stop".
- The edge lights while the field has focus. Do not add a second focus ring to the textarea.
