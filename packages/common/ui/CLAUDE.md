# `@common/ui`

The site's look, in SCSS: its colours, its font stacks, and the styles of every component. Nothing else: no TypeScript
and no build; the web app's `main.tsx` imports `@common/ui/theme/_main.scss` and Vite compiles it (`sass-embedded` is the
web app's dependency).

## Files

| Path | Contents |
| --- | --- |
| `theme/_main.scss` | The entry: `@use`s the theme, then each component's partial, alphabetically. |
| `theme/_variables.scss` | What isn't a colour: the font stacks, how thick a line is, and how wide an app's page grows. |
| `theme/_theme.scss` | The colours: the `$colors` map, emitted as `--ui-<name>` custom properties. `--ui-module-0` to `--ui-module-9` are the modules', one for each `tone` `@app/workbench` gives a module. |
| `theme/components/_<component>.scss` | One partial per component: `_app-description.scss`, `_app-facts.scss`, `_app-modules.scss` and `_app-sample.scss` (the parts an app builds its page from), `_app-list.scss` (the apps' names, over their modules' dots), `_app-page.scss` (an app's page), `_drawing.scss` (the drawing of the chosen app, behind the rest of the main area), `_headline.scss` (the front page's title), `_module-dot.scss` (a module's dot, in the colour of its tone), `_module-key.scss` (the chosen app's modules by name, on a phone) and `_workbench.scss` (the page itself, `body`, links and focus; and the shell: the header, the main area and the footer). |

## How it works

- **The site is dark**, whatever the system's theme, with no switch. A component reads `var(--ui-...)` for every colour.
- **The fonts are loaded by the web app's `index.html`**, not an `@import` here, which would keep the page blank until
  the font server answered: Instrument Serif for titles and Inter for whatever is read. Code is in the system's own
  monospaced font, so there is none to load.
- **A new partial needs the dev server restarted**: its long-running Sass compiler remembers a file it could not find,
  so a `@use` written before its partial exists keeps failing until `yarn dev` starts again.

## Conventions

[CODING-STANDARDS.md](../../../CODING-STANDARDS.md)'s *Styles*.
