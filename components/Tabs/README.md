# Tabs

Editor tabs: flat cells on `slab-2`, with a 2px light bar along the top of the current tab.

- `div.hl-tabs[role="tablist"]` > `button.hl-tab[role="tab"][aria-selected][aria-controls]`. Panels are `.hl-tabpanel[role="tabpanel"]`.
- Inside a tab: `hl-tab__kind` (a two-letter file kind in `dusk`), the name, `hl-tab__flag` ("M" in amber when modified) and `hl-tab__close`.
- Left and right arrows, Home and End move between tabs. Delete, or a click on `hl-tab__close`, fires `hl-close` with `{ index }`; the page removes the tab. `Hardlight.tabs(el, { onChange })` uses delegated events so tabs added or removed dynamically work without re-initialising.
- The close button has a 26px hit area. It appears on hover, on keyboard focus and on the current tab, and stays visible on touch (`hover: none`) devices.
