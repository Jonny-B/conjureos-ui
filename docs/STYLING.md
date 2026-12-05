# Styling a ConjureOS app with @conjureos/ui

Describes `@conjureos/ui` **1.2.0**. `npm update` refreshes this file with the
package, so it always matches the installed CSS. Depth: `MODERN_WHIMSY.md` in
this package (every token and component), `design-system.html` (live swatches),
and the in-app Developer Docs, "Theming your app".

## The rule in one line

Use the tokens and the `cui-*` classes. Never write a colour literal.

## Wire it in

Inside ConjureOS (Sandbox apps, the usual case) the shell serves the sheet:

```html
<link rel="stylesheet" href="/_conjureos/ui/v1.css" />
<body class="cui-ui">
```

In a project built with `conj-pack`, import the vendored copy by RELATIVE path
(the store bundler cannot serve a bare CSS import). `conj-pack init` does this:
`npm run sync:ui` (runs on install) copies `node_modules/@conjureos/ui/dist/ui.css`
to `src/conjureos-ui.css`, and `main.ts` imports `./conjureos-ui.css`. Commit
that copy. Wrap the app root in `class="cui-ui"`.

Two modes: `cui-ui` = tokens plus the `cui-*` primitives; `cui-tokens` = tokens
only (bring your own classes, use `var(--cui-...)`). Omit both to go off-brand.

## Palettes, light and dark

Two attributes on `<html>`, both optional:

```html
<html lang="en" data-theme="spr" data-flavor="dark">
```

- `data-theme`: `cnj` Conjure (default), `hal` Halloween, `fal` Fall, `win` Winter,
  `spr` Spring, `sum` Summer, `xms` Christmas, `est` Easter, `cnd` Candyland.
- `data-flavor`: `dark` or `light`. Absent = the browser's preference.

**Do not set either unless the person asked for a specific look.** With both absent
the app inherits ConjureOS's palette and follows light/dark. All 18 combinations meet
WCAG 2.1 AA, but only for the token pairings below.

To follow the person's ConjureOS theme and offer a picker in your settings, load
the resolver (`/_conjureos/ui/theme.js`, or `dist/theme.js` from the package):

```html
<script>ConjureTheme.init({ theme: "spr" });</script>
```

API: `init`, `setTheme(id | null)`, `setFlavor("dark" | "light" | null)`, `get`,
`subscribe(fn)`, `THEMES`. `null` means "follow the level above". Give users a theme
select whose first option is "Use ConjureOS theme" and a System / Dark / Light
toggle. To pin a look that only works in one palette (1.1.0 and later):
`ConjureTheme.init({ theme: "win", flavor: "dark", lock: true })`.

## Tokens (colour: always `var(--cui-...)`)

| Token | Use |
|---|---|
| `--cui-bg`, `--cui-bg-1`, `--cui-bg-2`, `--cui-bg-3` | Ground layers: canvas, card, raised or input, popover or selected |
| `--cui-fg`, `--cui-fg-mute`, `--cui-fg-dim` | The only three text tiers |
| `--cui-accent`, `--cui-accent-hover` | The lead hue as a FILL |
| `--cui-on-accent` | The label ON an accent fill. Never `white` |
| `--cui-link`, `--cui-link-hover` | The lead hue as TEXT. Not the same value as accent |
| `--cui-support`, `--cui-support-text`, `--cui-support-tint`, `--cui-support-line` | Second hue: fill, text, wash, border |
| `--cui-third`, `--cui-third-text`, `--cui-third-tint`, `--cui-third-line` | Third hue. Sparingly: a tag, one stat |
| `--cui-hero-bg`, `--cui-hero-fg`, `--cui-hero-mute`, `--cui-hero-line` | Featured card; text on it uses `--cui-hero-fg` |
| `--cui-tile`, `--cui-tile-line`, `--cui-glyph` | Icon tile inside a featured card |
| `--cui-success`, `--cui-warning`, `--cui-error`, `--cui-info`, `--cui-onstatus` | Status colours and the label on a status fill |
| `--cui-border`, `--cui-border-strong` | Hairline; hover and active edge |
| `--cui-secondary` | The quiet button fill |

Old aliases (`--cui-surface`, `--cui-accent-soft`, `--cui-danger`, `--cui-warn`,
`--cui-brand-gradient`, ...) still resolve until 2.0. Do not write new code with them.

## Scales (theme-independent)

- **Type** (system fonts only; `--cui-font-sans`, `--cui-font-mono`): `--cui-text-xs`
  11px, `-sm` 12, `-base` 14 (body), `-lg` 16, `-xl` 20, `-2xl` 24, `-3xl` 32 (big
  numbers only). Weights 400 body, 500 labels and buttons, 600 headings, 700 only for
  big numbers. Leading: `--cui-leading-tight` 1.2, `-normal` 1.5, `-loose` 1.7.
- **Space**: `--cui-space-0` (0), `-1` 4px, `-2` 8, `-3` 12, `-4` 16, `-5` 20, `-6` 24,
  `-8` 32, `-12` 48. No literal pixel gaps.
- **Radius**: `--cui-radius-sm` 6px (inputs, small chips), `--cui-radius` 10px (the default:
  cards, buttons), `--cui-radius-lg` 14px (modals), `--cui-radius-pill` 999px.
- **Border**: `--cui-border-width` 1px. Hairlines only.
- **Motion**: `--cui-duration-fast` 120ms (hover, focus), `--cui-duration` 180ms,
  `--cui-duration-slow` 320ms; `--cui-ease` by default, `--cui-ease-out` for
  entrances, `--cui-ease-bounce` only for moments with character. Durations go
  to 0 under `prefers-reduced-motion`; check it for animation you write yourself.
- **Shadow**: `--cui-shadow-sm`, `--cui-shadow`, `--cui-shadow-lg`, `--cui-shadow-accent`.

## Components (need `cui-ui` on an ancestor; class only, no JavaScript)

- Layout: `cui-stack-v`, `cui-stack-h`, `cui-stack-h--between`; `cui-divider`
- Text: `cui-heading`, `cui-subheading`, `cui-muted`, `cui-dim`, `cui-label`
- Surfaces: `cui-card`, `cui-card--interactive`, `cui-card--hero`, `cui-tile`, `cui-empty`
- Buttons: `cui-button` + `--primary`, `--secondary`, `--ghost`, `--danger`, `--warning`,
  `--info`, `--link`, `--pill`, `--sm`, `--lg`, `--icon`; `cui-button-group`
- Forms: `cui-field` (`cui-field__label`, `cui-field__hint`), `cui-input`, `cui-textarea`,
  `cui-select`, `cui-choice` with `cui-checkbox` or `cui-radio`, `cui-toggle`
  (`cui-toggle__track`), `cui-slider`, `cui-help` (`cui-help--error`, `cui-input--error`)
- Tags: `cui-pill` + `--success`, `--warn`, `--error`, `--info`, `--support`, `--third`,
  `--neutral`; `cui-chip`, `cui-chip--active`
- Feedback: `cui-alert` (`--success`, `--warning`, `--error`, `--info`), `cui-toast`,
  `cui-progress` (`cui-progress__bar`), `cui-spinner`, `cui-skeleton`, `cui-tooltip`
- Navigation: `cui-tabs` with `cui-tab` and `cui-tab--active`, `cui-breadcrumb`,
  `cui-menu` (`cui-menu-item`, `cui-menu-sep`), `cui-pagination` (`cui-is-current`)
- Data: `cui-table`, `cui-avatar`, `cui-avatar-stack`, `cui-stat`
- Overlay: `cui-modal-backdrop` with `cui-modal`

```html
<div class="cui-card cui-stack-v">
  <h2 class="cui-heading">Add a recipe</h2>
  <label class="cui-field"><span class="cui-field__label">Name</span><input class="cui-input" /></label>
  <div class="cui-stack-h cui-stack-h--between">
    <button class="cui-button cui-button--ghost">Cancel</button>
    <button class="cui-button cui-button--primary cui-button--pill">Save</button>
  </div>
</div>
```

## The rules that bite

1. **No hardcoded colours**: no hex, `rgb()`, `white`, `black`. A literal is wrong in
   eight of nine palettes and in one of two flavors. This includes `color: white` on a
   filled button: use `var(--cui-on-accent)`.
2. **Fill tokens are for fills, text tokens for text**: `--cui-accent` as a text colour,
   or `--cui-link` as a background, fails contrast. Same for `--cui-support` versus
   `--cui-support-text`.
3. **`--cui-on-accent` only goes on an opaque accent fill.** On a translucent wash
   (`color-mix(... var(--cui-accent) 30%, transparent)`) use `--cui-link` for the label.
   This is the most common contrast bug.
4. **Three text tiers, no fourth.** Four ground layers, no fifth.
5. **Layered surfaces use `--cui-bg-1` plus a `--cui-border` hairline**, not a white
   `rgba` wash (it vanishes on light flavors).
6. **`--cui-third` is a note, not a voice.** Never a dominant background.
7. **Never layer two translucent hues far apart** (accent over support): it muddies in
   some palettes.
8. **Scales, not literals**: radius, type size, spacing and durations come from the
   tokens above, not `13px` or `7px`.
9. **A featured card's text uses `--cui-hero-fg`**, because in some palettes the
   card is lighter than the page.
10. **Icons are inline SVG** (Font Awesome solid paths). Never emoji.
11. **Check both flavors.** Switch `data-flavor` and at least one other `data-theme`
    before you call it done. Depend on a token, never on the hex it resolves to today.

## Voice

Errors are soft rounded cards, not warning triangles. Empty states are invitations
("Nothing here yet, add one"), not status reports.
