# EmptyState

The one scenic moment: a hero title over the horizon, for a workspace with nothing running yet.

`.hl-empty` · Surfaces

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<section class="hl-empty hl-horizon" aria-labelledby="empty-title">
  <div class="hl-horizon__sky" aria-hidden="true"></div>
  <div class="hl-horizon__floor" aria-hidden="true"></div>
  <div class="hl-horizon__line" aria-hidden="true"></div>
  <div class="hl-empty__inner">
    <h1 class="hl-hero hl-glow" id="empty-title">Start a task</h1>
    <p>Open a repository and I will index the files before we plan the first edit.</p>
    <div class="hl-empty__actions">
      <button class="hl-btn hl-btn--light" type="button">Open folder</button>
      <span class="hl-kbds"><kbd class="hl-kbd">⌘</kbd><kbd class="hl-kbd">O</kbd></span>
    </div>
  </div>
</section>
```

## More

Long-form usage: `components/EmptyState/README.md`.
