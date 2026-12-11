# Field

A text or code input recessed into a `well`, with a mono label above and help below.

`.hl-field` · Inputs

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<div class="hl-field">
  <label class="hl-label" for="endpoint-url">Endpoint URL</label>
  <input class="hl-input is-code" id="endpoint-url" type="url" aria-describedby="endpoint-help" placeholder="https://api.example.com">
  <span class="hl-field__help" id="endpoint-help">Used for remote tool calls.</span>
</div>

<div class="hl-field is-fail">
  <label class="hl-label" for="webhook-url">Webhook URL</label>
  <input class="hl-input is-code" id="webhook-url" type="url" aria-invalid="true" aria-describedby="webhook-help" value="http://local">
  <span class="hl-field__help" id="webhook-help">
    <i class="hl-glyph" data-tone="fail" aria-hidden="true"></i>
    Start the URL with https://
  </span>
</div>
```

## Classes

| class | note |
| --- | --- |
| `.hl-input.is-code` | Monospace styling for paths, tokens and identifiers. |
| `.hl-field.is-wait` | Amber confirmation state; pair with `<i class="hl-glyph" data-tone="wait" aria-hidden="true"></i>`. |
| `.hl-field.is-fail` | Flare error state; pair with `aria-invalid="true"` on the input and `<i class="hl-glyph" data-tone="fail" aria-hidden="true"></i>`. |

## More

Long-form usage: `components/Field/README.md`.
