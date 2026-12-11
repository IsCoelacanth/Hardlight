# Diff

A code diff: added lines lit on `light-wash`, removed lines on `flare-wash`, each with a sign and a 2px edge.

`.hl-diff` · Code

## Use

Load `tokens.css` and `components/bundle.css`. Markup and CSS only; no JS required.

```html
<div class="hl-crumbs" aria-label="File path">
  <span>src</span><span>/</span><span>auth.ts</span>
</div>
<div class="hl-diff" role="region" tabindex="0" aria-label="Diff for src/auth.ts">
  <div class="hl-diff__row is-del">
    <span class="hl-diff__n">42</span>
    <span class="hl-diff__s" aria-hidden="true">−</span>
    <span><span class="hl-sr">Removed </span><span class="hl-syn-kw">const</span> store = <span class="hl-syn-kw">new</span> <span class="hl-syn-type">RedisSessionStore</span>();</span>
  </div>
  <div class="hl-diff__row is-add">
    <span class="hl-diff__n">42</span>
    <span class="hl-diff__s" aria-hidden="true">+</span>
    <span><span class="hl-sr">Added </span><span class="hl-syn-kw">const</span> store = <span class="hl-syn-fn">createTokenCache</span>();</span>
  </div>
</div>
```

## Classes

| class | note |
| --- | --- |
| `.hl-diff__row.is-add`, `.is-del`, `.is-fold` | Added (`light-wash`), removed (`flare-wash`) or folded hunk rows. |
| `.hl-syn-kw`, `.hl-syn-str`, `.hl-syn-type`, `.hl-syn-fn`, `.hl-syn-com` | Syntax spans for keywords, strings, types, functions and comments. |
| `.hl-crumbs` | File path breadcrumb bar placed above the diff. |

Include `role="region"`, `tabindex="0"` and `aria-label` on any scrollable diff, and prefix changed rows with `.hl-sr` ("Added" or "Removed") for screen readers.

## More

Long-form usage: `components/Diff/README.md`.
