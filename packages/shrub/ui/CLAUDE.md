# `@shrub-app/ui`

The shrub site's look, in SCSS: its colours, and the styles of every component. Nothing else — no
TypeScript and no build; the web app's `main.tsx` imports `@shrub-app/ui/theme/_main.scss` and Vite compiles it
(`sass-embedded` is the web app's dependency). Laid out as `@common/ui` is, vainavicz.dev's, and shares nothing with it.

## Files

| Path | Contents |
| --- | --- |
| `theme/_main.scss` | The entry: `@use`s the theme, then each component's partial, alphabetically. |
| `theme/_variables.scss` | What isn't a colour: the names of the `$categories`, the font stacks and `$line-width`. |
| `theme/_theme.scss` | The colours: the `$colors` map, emitted as `--ui-<name>` custom properties. |
| `theme/components/_<component>.scss` | One partial per component: `_button.scss` (a button), `_category.scss` (a category's colour, and its icon), `_details.scss` (the panel under the shrub), `_event-demo.scss` (the event emitter's demo), `_home.scss` (the front page: its title, a row to a category, and its modules' rows, each by where its module is), `_module-content.scss` (what a module gives its page: its description, its code and its demo), `_module-failure.scss` (what its page shows if it didn't load), `_module-mark.scss` (the ring that says where a module is), `_module-page.scss` (a module's page), `_module-skeleton.scss` (the shape of its content, while the module loads), `_not-found.scss` (an address with nothing at it), `_shrub.scss` (the canvas, and the modules' names over it) and `_workbench.scss` (the page itself, `body`, links and focus; and the shell: the header, the shrub's half, over its details, beside the pages', stacked on a narrow screen, and the footer). |

## How it works

- **The site is dark**, whatever the system's theme, with no switch. A component reads `var(--ui-...)` for every colour.
- **The fonts are loaded by the web app's `index.html`**, not an `@import` here: Instrument Serif for titles alone,
  JetBrains Mono for code and Inter for whatever is read. An `@import` would keep the page blank until the font server
  answered.
- **A category's colour is `--category`**, set by `category--<category>` on whatever is about that category; what is
  inside reads it and needs no class per category of its own.
- **The shrub is drawn in the colours its elements have here**: the canvas's `color` is the ink, and each
  `.shrub__link`'s is its branch's.
- **A module's ring takes its size, and the weight of its line, from whatever holds it** (`.home__mark`,
  `.workbench__mark`), as a line that suits a row is too thin in the footer. With reduced motion it stands still.

## Conventions

[CODING-STANDARDS.md](../../../CODING-STANDARDS.md)'s *Styles*.
