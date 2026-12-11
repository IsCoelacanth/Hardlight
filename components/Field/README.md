# Field

A text or code input recessed into a `well`, with a mono label above and help below.

- `div.hl-field` > `label.hl-label[for]` + `input.hl-input[id]` (or `textarea.hl-input`) + optional `span.hl-field__help` linked with `aria-describedby`. Keep the help outside the label so it is not read as part of the name.
- Add `is-code` to the input for paths, tokens and identifiers.
- Focus lights the border in `light` with a halo; the indicator is 2px wide in effect.
- `hl-field is-wait`: the value needs a person's confirmation (amber triangle in the help). `hl-field is-fail`: the value is invalid (flare square), with `aria-invalid="true"`.
- Help text says what to do: "Start the URL with https://", never "Invalid input".
