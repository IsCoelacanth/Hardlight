# Segmented

One choice from two to five options, shown side by side with a lit rail under the current one.

- `div.hl-seg[role="radiogroup"][aria-label]` > `button.hl-seg__opt[role="radio"][aria-checked][data-value]`.
- Arrow keys, Home and End move the choice; `Hardlight.segmented(el, { onChange })` returns `set(value)` and `value`.
- Use it for modes (Ask, Plan, Act) and views (Inline, Split). More than five options: use a menu.
