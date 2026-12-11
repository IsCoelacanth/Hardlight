# Omnibar

The single search field in a window's title bar, for files, symbols and commands.

`.hl-omni` · Inputs

## Use

Load `tokens.css` and `components/bundle.css` (plus `components/bundle.js` for the icon sprite). Markup and CSS only; no JS required beyond `Hardlight.icons()`.

```html
<label class="hl-omni">
  <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-search"/></svg>
  <input type="search" aria-label="Search files, symbols and commands" placeholder="auth-migration">
  <span class="hl-kbds" aria-hidden="true">
    <kbd class="hl-kbd">⌘</kbd>
    <kbd class="hl-kbd">K</kbd>
  </span>
</label>
```

## More

Long-form usage: `components/Omnibar/README.md`.
