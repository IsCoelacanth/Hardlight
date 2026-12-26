Hardlight is a design language for agentic tools. It sits where a Bauhaus workshop meets a film set lit for night. Every surface is a matte, hard-edged slab resting on plain black, and every signal is light. The type is human and the light is pale, so the machine reads as a calm colleague rather than a costume. It looks forward with optimism: the light means the machine is working for you.

## Six rules

- **One ground, many entities.** Every screen has one backdrop: plain near-black (`hl-ground`, on `void`), with no texture, gradient or horizon. A soft satin light shows only where a small transparent control, such as a line button, bends it. Everything people work with sits on it as a separate slab (`hl-slab`), with a `space-3` gutter of backdrop between every pair. Never nest slabs, and never let two slabs touch.
- **Surfaces are matte, signals are light.** Slabs are matte (`slab`, `slab-2`, `slab-3`: graphite in Glass, paper in Frost) and cast uncoloured `lift` shadows. Only things that mean something emit light: the primary action, the current selection, the running agent, a lit edge. If it glows, it is alive or it is the answer.
- **Light halates.** Emissive things bleed past their edges: `halation-1` for a lit edge, `halation-2` at rest on the light button, `halation-3` only on hover or ignition. Text glows only in display sizes and readouts (`hl-glow`). Halation is always coloured and has no offset; where it fades off around the light button, it carries a faint film grain, so light looks photographed rather than rendered.
- **Hard edges, barely rounded.** Corners are `r-hair` (2px) on small parts, `r-edge` (4px) on controls and slabs, and `r-frame` (6px) only on the outermost window. No pills and no soft cards. Circles are reserved for signals.
- **Three shapes carry state.** The Bauhaus primaries become the signals: a circle of `light` for the machine at work, a triangle of `amber` for anything waiting on a person, and a square of `flare` for failure and removal. Every shape comes with a word.
- **Contrast before glow.** Every text colour clears 4.5:1 on the grounds its token names. Control borders use `rim` (3:1 or better). Focus is a solid 2px `light-core` ring at a 2px offset. Glow is never the only way to see something.

## Voice and copy

- Write short, plain sentences in sentence case, with British spelling. Use no exclamation marks and no emoji.
- Labels (`type-label`) and headings (`type-heading`) are uppercase in the display face. Everything else is sentence case. File names keep their own case.
- The agent speaks in the first person and states what it did with numbers: "Rewrote authenticate() to verify bearer tokens", "+8 −4", "Thought for 6 s".
- When the agent stops, it says why in the person's terms: "You asked me to check before touching this."
- Buttons are verbs: "Apply changes", "Allow once", "Skip this step". A toast repeats the verb: "Applied 4 changes to auth.ts".
- Errors say what to do next: "Start the URL with https://".

## Colour

- There are two themes. **Glass** (`glass`, the default) is night: plain black, matte graphite slabs, pale ice light. **Frost** (`frost`) is the same room by day: plain pale grey, paper-white slabs, and the light deepened to a teal that still halates. Set `data-theme` on the root element, or call `Hardlight.theme.set('system')` to follow the device.
- Write every colour as a token and both themes follow. In Frost, `on-light` and `on-flare` turn white, `light-core` becomes the deepest teal rather than the brightest white, and lift shadows soften to graphite. Never branch on the theme in component CSS except for the backdrop texture, which bundle.css already handles.
- Grounds, from back to front: `void` (the backdrop), `slab` (entities), `slab-2` (heads and raised bands), `slab-3` (hover), `well` (recesses for inputs and readouts).
- Text: `ink` for primary text, `ink-2` for secondary text and resting icons, `ink-3` for labels, line numbers and placeholders. `ink-off` is only for disabled controls.
- `light` is the brand: a pale, low-chroma ice, closer to moonlight on glass than to neon. Use it for the primary action, the selection, active indicators and the running state. Text on a `light` fill is `on-light`. `light-core` is the white-hot centre of a light line and is the focus ring. `light-soft` is light at rest: done steps and lit edges. `light-wash` fills selected rows and added lines.
- `dusk` is a muted evening blue: types in code, the neutral info signal and links. It is never a button. Blue never fills a region; the grounds are neutral graphite.
- `amber` means a person is needed. `flare` means failure or destruction. Their washes (`flare-wash`) tint rows. Their halos (`amber-halo`, `flare-halo`) are only for halation.
- `edge` draws the matte outer edge of slabs and seams within them. It is decorative. `rim` is the border of anything you can operate.
- `halo` and `halo-far` are for glows only, never for fills. `glass-haze` is only the haze under the optional horizon.

## Type

- **Display** is Familjen Grotesk, a grotesk with ink traps cut into its joins, so it looks hand-finished at size. Use `type-hero` once per screen, `type-title` for page and dialog titles, `type-heading` in uppercase for sections inside a slab, and `type-label` in uppercase for slab, field and signal labels.
- **Text** is Atkinson Hyperlegible Next, a humanist sans drawn for people with low vision: every letter is built to be told apart. Use `type-body` for running text and messages, `type-control` for buttons, tabs and menu items, `type-small` for help, toasts and tooltips, and `type-lede` for the one intro paragraph.
- **Mono** is Atkinson Hyperlegible Mono, the same hand as the text, and only for code and measurement: `type-code` for code and paths, `type-data` for numbers beside controls (tabular figures), and `type-readout` in an `hl-readout` (`light`, `hl-glow`). Never use mono as decoration.
- The styles compile to classes of the same name (`type-body`, `type-label` and so on) using `rem` sizes so browser text scaling works. `.type-heading` and `.type-label` apply uppercase, and `.type-data` and `.type-readout` enable tabular figures. Use them for your own text. Components carry their sizes in `bundle.css`, so after changing a type token, check the components that use it.
- Keep running text near 68 characters wide. Never set body copy in the display face, and never set anything but labels and headings in uppercase.

## Space, radius and depth

- Spacing is on a 4px base, with two half-steps (`space-1.5`, `space-2.5`) for the insides of controls. Use `space-2` between chips and keys, `space-3` as the gutter between entities and for slab head padding, `space-4` inside slab bodies, `space-5` between groups and messages, and `space-6` for large slab padding.
- Radius follows size: `r-hair` for tags, keys, meter cells and switch tracks, `r-edge` for controls and slabs, and `r-frame` only for the window. Rows, tabs and diff lines are square (`r-0`).
- Depth has four levels, from back to front:
  0. Ground: plain `void`.
  1. Slab: `slab` with `lift`.
  2. Lit slab: adds `halation-1` and a bright seam. One per window.
  3. Overlay: menus, toasts and gates use `lift-high`.
- Recesses (`well`) go down instead of up: inputs, readouts and code wells have no lift.

## Motion

- Hard surfaces stop dead: presses and hovers use `dur-snap` with `ease-snap`, and menus, tabs and tooltips use `dur-sweep`.
- Light arrives fast and settles: when an entity appears, `Hardlight.ignite(el)` flashes its edge and traces its seam outward over `dur-ignite` with `ease-ignite`.
- Active loops are limited to five indicators of live work: the running signal ring, the scanline sweep, the busy agent mark (`hl-mark is-busy`), the busy button indicator (`hl-btn is-busy`) and the streaming caret (`hl-caret`). All five pause under reduced motion; nothing else pulses, shimmers or drifts.
- `prefers-reduced-motion` and `data-motion="reduced"` on the root stop animations and spatial travel while keeping colour and opacity state changes, with static indicators for running and busy states. `data-motion="full"` overrides the device setting.

## Iconography

- Icons are 24px line drawings with a 1.5 stroke, square caps and mitred corners, drawn with the same hard corners as the slabs. See the Icons component for the set.
- Inject the sprite with `Hardlight.icons()` (it runs on load) and write `<svg class="hl-icon"><use href="#hl-i-name"/></svg>`. Icons take their control's text colour.
- Icon-only buttons carry an `aria-label` and a `data-tip`. Use no emoji, no sparkles and no section numbers. Show the agent with the `hl-mark`: a disc of light held in a hard square.
- There is no logo yet. Set the name in the display face, using `type-hero` or `type-title`.

## Accessibility

- Focus: every focusable control, including menu items, shows a 2px solid `light-core` outline (at a 2px offset, or inset on tabs and menu items). Inputs and the composer light their border in `light` instead. Never remove focus without replacing it.
- Contrast and forced colours: each text token's note lists the grounds it passes on. Control borders use `rim`. Status always has a shape and a word, and the three shapes differ in form and lightness, not hue alone. Under `forced-colors: active`, focus rings and custom states remain visible.
- Keyboard and pointer: segmented controls and tabs move with the arrow keys. Menus take arrows, Home, End, type-ahead and Esc. Tooltips are hoverable, preserve existing `aria-describedby` tokens and hide on Esc. Coarse and touch pointers expand interactive targets to 44px.
- Live regions: toasts are polite and pause auto-dismiss on hover and focus; `fail` toasts announce in a separate assertive alert region. Readouts that tick are not announced.

## Using the components

- Load `tokens.css`, then `components/bundle.css`. Add `components/bundle.js` for behaviour: it defines `window.Hardlight` and needs no libraries. `Hardlight.theme` switches between Glass and Frost.
- Write the markup from each component's guidelines, then call `Hardlight.init()` once. It injects the icons and wires switches, segmented controls, tabs, meters, menus (any trigger with `aria-haspopup="menu"` and `aria-controls`) and tooltips (`data-tip`).
- Keep state in ARIA: `aria-checked` on switches, segments and menu radios, `aria-selected` on tabs, `aria-current` on the rail and steps, and `aria-pressed` on toggle buttons. Classes such as `is-lit` and `is-wait` only change appearance.
- Start every page with `<div class="hl-ground" aria-hidden="true"></div>`, and lay out entities in an `hl-stage` or `hl-window`.
