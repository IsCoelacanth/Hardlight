# Message

Chat turns: a person speaks from a raised slab on the right; the agent speaks directly on the surface.

`.hl-thread` · `.hl-msg` · Assistant

## Use

Load `tokens.css` and `components/bundle.css`. Add `components/bundle.js` to stream agent replies with `Hardlight.stream()`.

```html
<div class="hl-thread">
  <div class="hl-msg hl-msg--user">
    <p>Replace <code class="hl-code">RedisSessionStore</code> with the token cache.</p>
  </div>
  <div class="hl-msg">
    <div class="hl-msg__who">
      <span class="hl-mark" aria-hidden="true"></span>
      <span class="hl-label">Agent</span>
    </div>
    <p id="agent-reply">Rewrote <code class="hl-code">authenticate()</code> to verify bearer tokens.</p>
    <div class="hl-msg__meta">
      <span>Thought for 6 s</span>
      <span>+8 −4</span>
    </div>
  </div>
</div>
```

```js
const stream = Hardlight.stream(
  document.getElementById('agent-reply'),
  'Rewrote authenticate() to verify bearer tokens.',
  { speed: 38, onDone() { console.log('Finished'); } }
);
// stream.stop();
```

## Options (`StreamProps`) and API

`Hardlight.stream(el, text, props?)` writes text word by word with a streaming `.hl-caret` (skipping straight to the full text under reduced motion) and returns `{ stop(): void }`.

| option | type | note |
| --- | --- | --- |
| `speed` | `number` | Milliseconds between words. Default `38`. |
| `onDone` | `() => void` | Called once the full text has been written. |

## More

Long-form usage: `components/Message/README.md`.
