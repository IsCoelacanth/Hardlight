# Tokens

Every token of the system, a section per group: Text — 4 tokens; Fills and status backgrounds — 2 tokens; Palette ramps and brand — 20 tokens; Type styles, families, font files; Spacing — 10 tokens; Radius — 4 tokens; Shadow — 7 tokens; Duration — 4 tokens; Easing — 3 tokens; Effect — 1 token.

Set `data-theme="frost"` on the root or any wrapper element to switch to the Frost theme; `[data-theme="frost"]` also sets `color-scheme: light` on that element so native scrollbars and form controls match.

## Color · Text

### Use

```css
/* in a page’s CSS, in the glass theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--ink, #edf0f0);
/* a page in another theme: link or inline tokens.css, put data-theme="frost" on the element that wraps the page, and take each fallback from the frost column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--ink, #111517);
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #edf0f0;
```

### Tokens (4)

| token | glass | frost | usage |
| --- | --- | --- | --- |
| `--ink` | #edf0f0 | #111517 | Primary text on every ground in both themes (14.6:1 or better). |
| `--ink-2` | #a7adb0 | #454d52 | Secondary text and resting icons on every ground in both themes (7.0:1 or better). |
| `--ink-3` | #878e93 | #5f676c | Labels, line numbers, metadata and placeholders on every ground in both themes (4.7:1 or better). |
| `--ink-off` | #3f4549 | #b3b9bc | Disabled text and icons only. Exempt from contrast; always pair with a disabled control. |

## Color · Fills and status backgrounds

### Use

```css
/* in a page’s CSS, in the glass theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--on-light, #061214);
/* a page in another theme: link or inline tokens.css, put data-theme="frost" on the element that wraps the page, and take each fallback from the frost column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--on-light, #ffffff);
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #061214;
```

### Tokens (2)

| token | glass | frost | usage |
| --- | --- | --- | --- |
| `--on-light` | #061214 | #ffffff | Text and icons on a `light`, `light-core`, `dusk` or `amber` fill: near-black in Glass, white in Frost (5.6:1 or better). |
| `--on-flare` | #170500 | #ffffff | Text on a `flare` fill, for the hovered destructive button (5.8:1 or better). |

## Color · Palette ramps and brand

### Use

```css
/* in a page’s CSS, in the glass theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--void, #070707);
/* a page in another theme: link or inline tokens.css, put data-theme="frost" on the element that wraps the page, and take each fallback from the frost column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--void, #e6e8e7);
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #070707;
```

### Tokens (20)

| token | glass | frost | usage |
| --- | --- | --- | --- |
| `--void` | #070707 | #e6e8e7 | The backdrop every entity rests on (`hl-ground`): smoked, weathered glass in Glass; frosted glass in daylight in Frost. Never use it inside a slab. |
| `--glass-haze` | #dbe6ea1a | #ffffff8c | The milky weathering on the backdrop glass and the haze under the horizon. Decorative only, never a border or fill. |
| `--slab` | #0c0d0e | #fbfbfa | Surface of an entity (`hl-slab`): panels, editors, the composer, menus. Matte and opaque. |
| `--well` | #060708 | #eef0ef | Recessed ground for inputs, readouts and code wells. Darker than the slab it sits in. |
| `--edge` | #23272a | #d3d8d8 | The matte outer edge of every slab, and seams that divide a slab. Decorative: it never marks a control. |
| `--rim` | #6a737a | #7b8489 | Borders of controls (inputs, line buttons, switches, tags, keys): 3.0:1 or better on every ground in both themes. |
| `--light` | #a3d9e3 | #22707f | The light. Glass: a pale, low-chroma ice. Frost: the same hue, deepened so it reads in daylight. Primary action fill, selection, active indicators, the running state; also text on every ground (4.6:1 or better in both themes). |
| `--light-core` | #eef9fb | #0c4a56 | The most intense point of a light line: the focus ring, hover on the primary button, the brightest cell of a meter. White-hot in Glass, deep teal in Frost. |
| `--light-soft` | #6f9ea8 | #4f8d9a | Light at rest: lit edges of active slabs, done steps, inactive meter ticks. 3:1 or better as a mark in both themes; text only in Glass. |
| `--light-wash` | #122022 | #deedf0 | Selected rows, the current segment and added diff lines. Text on it is `ink` or `light`. |
| `--dusk` | #8e9bbd | #47578a | Muted evening blue. Types in code, the neutral info signal, links in running text (5.7:1 or better in both themes). Never a button fill. |
| `--amber` | #f2c14e | #8f5d00 | Triangle signal: waiting on a person (permission gates, warnings, modified files, near-full meters). Also string literals in code. Text on every ground in both themes. |
| `--flare` | #f0703a | #b23f12 | Square signal: failure, removal and destructive actions. Text on every ground in both themes (4.7:1 or better). |
| `--flare-wash` | #241008 | #fbe8df | Removed diff lines and failed rows. Text on it is `ink`, `ink-2` or `flare`. |
| `--halo` | #a3d9e352 | #22707f3d | The near glow of light: inner halation in shadows and text glow. Never a fill. |
| `--halo-far` | #a3d9e31c | #22707f17 | The far scatter of light: outer halation, and the pools of light behind the backdrop glass. Never a fill. |
| `--flare-halo` | #f0703a4d | #b23f1233 | Halation around flare marks: the hovered destructive button and failed steps. |
| `--amber-halo` | #f2c14e3d | #8f5d0029 | Halation around a gate that is waiting on a person. |

| ramp | step and value (glass) | step and value (frost) |
| --- | --- | --- |
| `--slab-*` | 2 #121415, 3 #1a1d1f | 2 #f3f4f3, 3 #e8ebeb |

## Type

Set text in one of the styles below: write its values from the Styles and Families tables, or, on a page that links or inlines `tokens.css`, prefer its variable or utility class. Type sizes and line heights compile to `rem` (shown below with their `px` equivalents at a 16px root) so browser text scaling works. `.type-heading` and `.type-label` include `text-transform: uppercase`, and `.type-data` and `.type-readout` include `font-variant-numeric: tabular-nums`.

### Use

```css
/* any surface: a style's values from the Styles and Families tables */
font: 600 3.25rem/3.375rem "Familjen Grotesk", "Helvetica Neue", system-ui, sans-serif; letter-spacing: -0.025em;
/* a page that links or inlines tokens.css: prefer the variables, so that a change to tokens.css reaches the page */
font: var(--text-type-hero); letter-spacing: -0.025em;
font-family: var(--font-display);   /* the family alone */
```

### Styles

| style | CSS | size / line (px at 16px root), tracking, traits | weight | family | usage |
| --- | --- | --- | --- | --- | --- |
| `type-hero` | `.type-hero`, `--text-type-hero` | 3.25rem / 3.375rem (52px / 54px), letter-spacing -0.025em | 600 | `display` | One per screen: empty states, onboarding, the wordmark. Add the `hl-glow` text glow. |
| `type-title` | `.type-title`, `--text-type-title` | 1.5rem / 1.875rem (24px / 30px), letter-spacing -0.01em | 600 | `display` | Page and dialog titles. |
| `type-heading` | `.type-heading`, `--text-type-heading` | 0.8125rem / 1.125rem (13px / 18px), letter-spacing 0.06em, `text-transform: uppercase` | 600 | `display` | Section heads inside a slab. Always uppercase. |
| `type-label` | `.type-label`, `--text-type-label` | 0.6875rem / 0.875rem (11px / 14px), letter-spacing 0.08em, `text-transform: uppercase` | 600 | `display` | Slab, field and signal labels and tag kinds. Always uppercase. The ink traps keep it warm at small sizes. |
| `type-lede` | `.type-lede`, `--text-type-lede` | 1.1875rem / 1.75rem (19px / 28px) | 400 | `text` | The one introductory paragraph under a title. |
| `type-body` | `.type-body`, `--text-type-body` | 0.9375rem / 1.4375rem (15px / 23px) | 400 | `text` | Running text, messages, descriptions. |
| `type-control` | `.type-control`, `--text-type-control` | 0.875rem / 1.25rem (14px / 20px) | 500 | `text` | Button labels, tabs, menu items, segment labels. |
| `type-small` | `.type-small`, `--text-type-small` | 0.8125rem / 1.125rem (13px / 18px) | 400 | `text` | Help text, tooltips, toasts, secondary rows. |
| `type-code` | `.type-code`, `--text-type-code` | 0.8125rem / 1.25rem (13px / 20px) | 400 | `mono` | Code, diffs, file paths, token names. |
| `type-data` | `.type-data`, `--text-type-data` | 0.75rem / 1rem (12px / 16px), `font-variant-numeric: tabular-nums` | 400 | `mono` | Numbers beside controls: durations, counts, sizes. |
| `type-readout` | `.type-readout`, `--text-type-readout` | 1.875rem / 2.125rem (30px / 34px), letter-spacing 0.01em, `font-variant-numeric: tabular-nums` | 300 | `mono` | Instrument numbers in an `hl-readout` well, in `light` with `hl-glow`. |

### Families

| family | CSS variable | stack |
| --- | --- | --- |
| `display` | `--font-display` | `"Familjen Grotesk", "Helvetica Neue", system-ui, sans-serif` |
| `text` | `--font-text` | `"Atkinson Hyperlegible Next", system-ui, sans-serif` |
| `mono` | `--font-mono` | `"Atkinson Hyperlegible Mono", ui-monospace, "SF Mono", monospace` |

### Font files

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/FamiljenGrotesk-Variable.woff2`, `fonts/AtkinsonHyperlegibleNext-Variable.woff2` and `fonts/AtkinsonHyperlegibleMono-Variable.woff2` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/FamiljenGrotesk-Variable.woff2` lands on `project/ds/<folder>/fonts/FamiljenGrotesk-Variable.woff2`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

`tokens.css` carries the `@font-face` rules for a page that links it and names each family by the CSS variable below.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| Familjen Grotesk | `fonts/FamiljenGrotesk-Variable.woff2` (weight 400 700) | `read fonts/FamiljenGrotesk-Variable.woff2` | `var(--font-display)` | `familjen-grotesk` |
| Atkinson Hyperlegible Next | `fonts/AtkinsonHyperlegibleNext-Variable.woff2` (weight 200 800) | `read fonts/AtkinsonHyperlegibleNext-Variable.woff2` | `var(--font-text)` | `atkinson-hyperlegible-next` |
| Atkinson Hyperlegible Mono | `fonts/AtkinsonHyperlegibleMono-Variable.woff2` (weight 200 800) | `read fonts/AtkinsonHyperlegibleMono-Variable.woff2` | `var(--font-mono)` | `atkinson-hyperlegible-mono` |

## Spacing

### Use

```css
/* any surface: a token’s value from the table below */
padding: 4px;
/* a page that links or inlines tokens.css: prefer the token’s name, so that a change to tokens.css reaches the page */
padding: var(--space-1);
```

### Tokens (10)

| token | value | usage |
| --- | --- | --- |
| `--space-1` | 4px | Icon to label inside a control; between stacked labels. |
| `--space-1\.5` | 6px | Icon to label inside buttons and tags; label to field. |
| `--space-2` | 8px | Between chips, keys, tags and icon buttons. |
| `--space-2\.5` | 10px | Inline padding of inputs, menu items and the composer bar. |
| `--space-3` | 12px | The gutter: the gap of backdrop between entities, and slab head padding. |
| `--space-4` | 16px | Padding inside a slab body; between a control and its label group. |
| `--space-5` | 24px | Between groups inside a slab; between messages. |
| `--space-6` | 32px | Padding of large slabs and dialogs. |
| `--space-7` | 48px | Between sections of a page; the activity rail width. |
| `--space-8` | 64px | Page margins on wide screens; around a hero. |

## Radius

### Use

```css
/* any surface: a token’s value from the table below (--r-0: 0px) */
/* a page that links or inlines tokens.css: prefer var(--r-0), so that a change to tokens.css reaches the page */
```

### Tokens (4)

| token | value | usage |
| --- | --- | --- |
| `--r-0` | 0px | Rows, tabs, diff lines and anything that tiles edge to edge. |
| `--r-hair` | 2px | Small parts: tags, keycaps, switch tracks, meter cells, inline code. |
| `--r-edge` | 4px | Controls and slabs: buttons, inputs, menus, panels, the composer. |
| `--r-frame` | 6px | Top-level frames only: an app window, a dialog. Never deeper than one level. |

## Shadow

Hard surfaces cast shadow; light only ever glows. Lift shadows carry no colour (black in Glass, a soft graphite in Frost); halation is coloured and has no offset.

### Use

```css
/* any surface: a token’s value from the table below (--lift: inset 0 1px 0 #ffffff0a, 0 18px 48px #000000d9 in the glass theme; the table gives its value in the others) */
/* a page that links or inlines tokens.css: prefer var(--lift), so that a change to tokens.css, or a change of theme, reaches the page */
```

### Tokens (7)

| token | value | usage |
| --- | --- | --- |
| `--lift` | inset 0 1px 0 #ffffff0a, 0 18px 48px #000000d9 · frost: inset 0 1px 0 #ffffffb3, 0 1px 2px #1115171a, 0 14px 36px #1115171f | Every slab: a hard, unlit surface floating above the void. |
| `--lift-high` | inset 0 1px 0 #ffffff0f, 0 24px 72px #000000f2, 0 0 0 1px #00000080 · frost: inset 0 1px 0 #ffffffcc, 0 2px 6px #1115171f, 0 22px 56px #1115172e, 0 0 0 1px #11151714 | Overlays: menus, toasts, the command palette, gates. |
| `--halation-1` | 0 0 0 1px #a3d9e34d, 0 0 10px #a3d9e32e · frost: 0 0 0 1px #22707f59, 0 0 10px #22707f29 | A lit edge: the active slab, a focused input, a hovered line button. |
| `--halation-2` | 0 0 0 1px #a3d9e38c, 0 0 14px #a3d9e352, 0 0 44px #a3d9e321 · frost: 0 0 0 1px #22707f99, 0 0 14px #22707f40, 0 0 40px #22707f1f | Emissive controls: the primary button at rest, a switch thumb that is on. |
| `--halation-3` | 0 0 0 1px #eef9fb, 0 0 12px #a3d9e3a6, 0 0 36px #a3d9e352, 0 0 96px #a3d9e329 · frost: 0 0 0 1px #0c4a56, 0 0 12px #22707f73, 0 0 36px #22707f38, 0 0 90px #22707f1f | Peak light: the primary button hovered, an ignition flash. Never at rest. |
| `--halation-flare` | 0 0 0 1px #f0703a99, 0 0 14px #f0703a4d · frost: 0 0 0 1px #b23f1299, 0 0 14px #b23f1238 | A destructive button hovered, a failed step. |
| `--halation-amber` | 0 0 0 1px #f2c14e80, 0 0 18px #f2c14e33 · frost: 0 0 0 1px #8f5d0080, 0 0 18px #8f5d0024 | A gate or field waiting on a person. |

## Duration

### Use

```css
/* any surface: a token’s value from the table below (--dur-snap: 90ms) */
/* a page that links or inlines tokens.css: prefer var(--dur-snap), so that a change to tokens.css reaches the page */
```

### Tokens (4)

| token | value | usage |
| --- | --- | --- |
| `--dur-snap` | 90ms | Presses, hovers, switch thumbs. |
| `--dur-sweep` | 220ms | Menus, tabs, tooltips arriving. |
| `--dur-ignite` | 520ms | An entity's edge tracing on when it appears (`Hardlight.ignite`). |
| `--dur-breathe` | 2400ms | The running signal ring, scanline sweep and busy agent mark. All active loops pause under reduced motion. |

## Easing

### Use

```css
/* any surface: a token’s value from the table below (--ease-snap: cubic-bezier(0.2, 0, 0, 1)) */
/* a page that links or inlines tokens.css: prefer var(--ease-snap), so that a change to tokens.css reaches the page */
```

### Tokens (3)

| token | value | usage |
| --- | --- | --- |
| `--ease-snap` | cubic-bezier(0.2, 0, 0, 1) | With `dur-snap` and `dur-sweep`: hard surfaces stop dead. |
| `--ease-ignite` | cubic-bezier(0.16, 1, 0.3, 1) | With `dur-ignite`: light arrives fast and settles. |
| `--ease-breathe` | cubic-bezier(0.45, 0, 0.55, 1) | With `dur-breathe` for loops. |

## Effect

Texture laid over light. Plain numbers, read by bundle.css.

### Use

```css
/* any surface: a token’s value from the table below (--grain-strength: 0.16) */
/* a page that links or inlines tokens.css: prefer var(--grain-strength), so that a change to tokens.css reaches the page */
```

### Tokens (1)

| token | value | usage |
| --- | --- | --- |
| `--grain-strength` | 0.16 | Opacity of the film-grain speckle cut into the falloff of each glow: around the light button, either side of the horizon line, and in the backdrop's pools of light. Never on fills, text or matte surfaces. 0, or data-grain="off" on the root, turns it off. |
