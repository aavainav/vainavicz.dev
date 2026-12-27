# `@shrub-app/ui`

The shrub site's look, in SCSS: the light and dark themes, and the styles of every component. Nothing else — no
TypeScript and no build; the web app's `main.tsx` imports `@shrub-app/ui/theme/_main.scss` and Vite compiles it
(`sass-embedded` is the web app's dependency). Laid out as `@common/ui` is, vainavicz.dev's, and shares nothing with it.

## Files

| Path | Contents |
| --- | --- |
| `theme/_main.scss` | The entry: `@use`s the themes, then each component's partial, alphabetically. |
| `theme/_variables.scss` | What light and dark share: the two font stacks and `$line-width`. |
| `theme/_theme.scss` | What differs: the `$colors` map, each name a `(light, dark)` pair, emitted as `--ui-<name>` custom properties. |
| `theme/components/_<component>.scss` | One partial per component: `_home.scss` (the front page: its title, and the list's rows, each by where its module is), `_module-mark.scss` (the ring that says where a module is) and `_workbench.scss` (the page itself, `body`, links and focus; and the shell: the header, the drawing's half beside the pages', stacked on a narrow screen, and the footer). |

## How it works

- **The page follows the system's theme** (`prefers-color-scheme`); there is no switch yet. A component reads
  `var(--ui-...)` and carries no theme's selector of its own.
- **The fonts are loaded by the web app's `index.html`**, not an `@import` here: Instrument Serif for titles and Inter
  for the rest. An `@import` would keep the page blank until the font server answered.
- **A module's ring takes its size, and the weight of its line, from whatever holds it** (`.home__mark`,
  `.workbench__mark`), as a line that suits a row is too thin in the footer. With reduced motion it stands still.

## Conventions

[CODING-STANDARDS.md](../../../CODING-STANDARDS.md)'s *Styles*, as `@common/ui` follows them.
