# Diff

A code diff: added lines lit on `light-wash`, removed lines on `flare-wash`, each with a sign and a 2px edge.

- `div.hl-diff` > `div.hl-diff__row` (with `is-add`, `is-del` or `is-fold`) > `span.hl-diff__n` (line number), `span.hl-diff__s` (+, − or space) and the code.
- Syntax classes: `hl-syn-kw` keywords (`light`), `hl-syn-str` strings (`amber`), `hl-syn-type` types (`dusk`), `hl-syn-fn` functions (`ink`), `hl-syn-com` comments (`ink-3`). Everything else is `ink-2`.
- Put `hl-crumbs` above the diff for the file path.
- A diff that scrolls takes `role="region"`, `tabindex="0"` and an `aria-label`, so keyboard users can reach and scroll it.
- Never rely on the tint alone: the sign column is always present. For screen readers, add `<span class="hl-sr">Added</span>` or `Removed` at the start of each changed row.
