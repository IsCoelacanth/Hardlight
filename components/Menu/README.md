# Menu

A popup of actions on a slab: items light from the left on hover and focus; destructive items flare.

- Trigger: `button[aria-haspopup="menu"][aria-controls]`. Menu: `div.hl-menu[role="menu"][aria-label]` with `button.hl-menu__item[role="menuitem"]`, `menuitemcheckbox` or `menuitemradio`.
- Extras: `hl-menu__label` (a heading), `hl-menu__sep`, shortcuts in `hl-kbds`, `is-flare` for destructive items.
- `init()` wires every trigger; or call `Hardlight.menu(trigger, menu, { align, onSelect })`. Arrows, Home, End, type-ahead and Esc work; focus returns to the trigger.
- `is-inline` renders a menu in place for documentation.
