# Tooltip

A one-line label for icon buttons, with optional keys, shown on hover and focus.

- Add `data-tip="History"` to any element, and `data-tip-kbd="⌘ K"` for a shortcut (space-separated keys). `data-tip-place` takes `top` (default), `bottom` or `right`.
- `Hardlight.tooltips()` runs inside `init()`. Tooltips remain open when hovered (WCAG 1.4.13), preserve any existing `aria-describedby` tokens on the trigger and hide on Esc.
- The element still needs its own `aria-label`; the tip is a visual aid.
