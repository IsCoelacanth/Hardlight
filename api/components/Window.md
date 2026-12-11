# Window

An application frame: a title bar and a stage of entities on the ground, as rail, editor and agent slabs.

`.hl-window` · Surfaces

## Use

Load `tokens.css` and `components/bundle.css` (plus `components/bundle.js` if the window contains interactive components). Markup and CSS only for the frame itself; call `Hardlight.init()` for interactive children.

```html
<div class="hl-window">
  <div class="hl-ground is-contained" aria-hidden="true"></div>
  <header class="hl-window__bar">
    <span class="hl-lights" aria-hidden="true"><i></i><i></i><i></i></span>
    <label class="hl-omni">
      <svg class="hl-icon" aria-hidden="true"><use href="#hl-i-search"/></svg>
      <input type="search" aria-label="Search workspace" placeholder="auth-migration">
      <span class="hl-kbds" aria-hidden="true"><kbd class="hl-kbd">⌘</kbd><kbd class="hl-kbd">K</kbd></span>
    </label>
    <span class="hl-signal" data-tone="run">
      <i class="hl-glyph" data-tone="run" aria-hidden="true"></i>
      Running
    </span>
  </header>
  <div class="hl-window__body">
    <nav class="hl-rail" aria-label="Workspace tools">…</nav>
    <section class="hl-slab is-lit" data-pane="editor" data-active="true">…</section>
    <section class="hl-slab" data-pane="agent">…</section>
  </div>
</div>
```

## Responsive panes

Below 720px wide, `.hl-window__body` collapses to show one entity at a time: give each switchable entity a `data-pane` attribute and set `data-active="true"` on the active pane when switching from the rail.

## More

Long-form usage: `components/Window/README.md`.
