# `@common/ui`

The site's look, in SCSS: its fonts, the light and dark themes, and the styles of every component. Nothing else —
no TypeScript and no build; the web app's `main.tsx` imports `@common/ui/theme/_main.scss` and Vite compiles it
(`sass-embedded` is the web app's dependency). The theme *service*, which picks light or dark, is
`@app/workbench`'s `IThemeService`.

## Files

| Path | Contents |
| --- | --- |
| `theme/_main.scss` | The entry: `@use`s the themes, then each component's partial, alphabetically. |
| `theme/_variables.scss` | What light and dark share: the fonts' `@import`, `$accent`, the three font stacks, `$line-width`. |
| `theme/_theme.scss` | What differs: the `$colors` map, each name a `(light, dark)` pair, emitted as `--ui-<name>` custom properties. |
| `theme/components/_<component>.scss` | One partial per component: `_workbench.scss` (also the page itself: `body`, links, `code`, focus, and the sky's canvas behind the shell; the header's link to GitHub, lettered as the theme's switch; and the dock along the bottom, the workbench's row holding `@app/devtools`' panel over their status bar and sticking to the bottom of the window), `_code.scss` (the code view: numbered lines, wrapped when too long for their half, a colour per token kind -- comments, functions, keywords, literals, properties, punctuation, strings and types -- and the see-through box the visitor edits in, laid over the lines and wrapping as they do), `_constellation.scss` (vainavicz.dev's preview: a star chart in SVG of the modules its `main.tsx` loads, the workbench a star in the accent, planets, bodies filled or hollow, dashed links, faint registration marks, mono names in ink or muted, each outlined in the background's colour so a line passing behind it stops short, and a caption under it; each star a button, with an unseen circle to hit, the chosen one ringed and its lines lit in the keyword colour; and the details under the caption: the module's name, package and ×, what it does, and its facts in two columns, or the hint), `_not-found.scss`, `_overview.scss` (the front page, `overview.md`: the orbit drawing, at most 960px wide and as tall as its width allows: its sun and the workspace's orbit, the planet, the projects' rings, moons and the lines to their names, and its labels, each outlined in the background's colour so a line passing behind it stops short; the headline, the lede across the page, the manifest and the stack, each row numbered with its note under its name, the note left out on a narrow screen, where a row's number, and a project's kind, take a line above its name), `_panel.scss` (the panel in the dock: 320px tall, or 45% of a short window, and none while closed; a strip of tabs drawn as the editor's, each with its count boxed, filled with the accent on the open tab, and at the strip's end the open tab's tools, in small mono capitals -- the graph's legend, hidden on a narrow screen, and the switch between table and graph, the view on show filled with the accent as the theme toggle draws its setting -- then ×; the open tab's body scrolling under it; the Services table in mono, its headings kept in sight as it scrolls, the services each takes in the string colour, a service not created muted, and the ● of one created in the accent, in the table and the legend alike; the Events log in the same table, each event's time muted and its name in the code view's colour for a name called, `code-function`; the Modules table in the same, a module loaded in the `ok` colour, one loading muted, and one failed in the `error` colour, with what it threw under it, wrapping, and its stack behind a small capitals `Stack` disclosure, muted; and the line shown when there is nothing to draw), `_records-bot.scss` (the records bot's preview: the channel over atom.forms' frame, under a bar with its name and what the bot has heard, wrapping on a narrow screen; a lede; the messages, each its author and time over what it says, in a list that scrolls past 240px; and the latest message as a real bot would send it), `_services-graph.scss` (the Services tab's graph, an SVG in mono at 11px, the size its component works its names' widths out from: each level's heading in small muted capitals; a service's dot, filled with the accent once created, as the theme toggle fills its setting, and hollow until then; its name, in ink once created and muted until then, outlined in the background's colour so a line passing behind it stops short; and the dashed lines, each ended by a small muted mark), `_skeleton.scss` (what stands in for a page, and for the explorer's sections, while modules are still loading: bars in the `skeleton` colour -- a tab strip with one tab over a headline and three paragraphs, or two sections, each a heading over links -- that pulse, unless the visitor asks for less motion), `_status-bar.scss` (the bar along the bottom of the shell, last in the dock, which sticks for it: its signal, in the `error` colour once a module has failed; and, at its end, the panel's toggles, one per tab, beside the copyright, each lit while its tab is open), `_theme-toggle.scss`, `_workflow.scss` (a flowchart drawn in SVG: rounded terminals, step boxes, decision diamonds in the accent, links with arrowheads and their yes/no labels, and a credit under it; @shrub/core's preview), `_workspace.scss` (the editor's tab strip, each tab's link and ×, and the split under it: a project's file beside its preview, the bars level across the two (an editable file's, with its Reset, and a preview's, saying what it shows: atom.forms' frames' and vainavicz.dev's chart's alike), what stopped an edit from running in the `error` colour, the frame of the next run loading hidden behind the one on show, stacked on a narrow screen, the frame a preview page built elsewhere fills it with, at least 640px tall, and the hint a preview shows until it has something to draw). |

## How the themes work

- `:root` and `[data-theme="light"]` take each pair's light side, `[data-theme="dark"]` its dark side. Until
  `IThemeService` sets `data-theme` on `<html>`, a `prefers-color-scheme: dark` block gives `:root` the dark side,
  so the page follows the system before the JavaScript runs.
- **A component reads `var(--ui-...)` and never carries a `[data-theme]` selector of its own**, so everything that
  changes between light and dark is in `_theme.scss`. A value the same in both is a Sass variable in
  `_variables.scss` instead (`v.$accent`).
- Dark's sky is a canvas, not a stylesheet: `@app/workbench`'s `SkyService` draws stars on it, in the `star`,
  `star-accent` and `star-dim` colours, which it reads from the canvas's computed style.
  `_workbench.scss` only places it (`workbench__sky`, fixed behind the shell). Light draws no sky, so those names are
  transparent in light.
- Light is the "instrument" look and dark is "deep space"; both use the same fonts (Sora, Inter, JetBrains Mono).
- The code view's colours come from the two design concepts: keywords are `keyword`, comments `muted`, and the
  `code-*` names cover the rest: `code-function` (a name called, cobalt in light and sky blue in dark),
  `code-literal` (numbers, `true` and `false`: raspberry, pink), `code-property` (keys and JSX attributes: teal,
  mint), `code-punctuation` (brackets and operators, quieter than the code between them), `code-number` (the line
  numbers), `code-type` and `code-string` (whose lavender wash is light's alone). `error` is what went
  wrong, an edit that didn't run: a red that reads on white, and a soft coral on deep space.
- `skeleton` is the bars that stand in for what is still loading: a faint grey on white, and the ink at 8% on deep
  space.
- `ok` is what went right, a module loaded, in the devtools' Modules tab: a deep green on white, and a soft green on
  deep space.
- **A new partial needs the dev server restarted**: its long-running Sass compiler remembers a file it could not find,
  so a `@use` written before its partial exists keeps failing until `yarn dev` starts again.

## Conventions

- Classes are BEM (`.workbench__explorer-item`, `.theme-toggle__option--on`); a component's element ids are for its
  tests, not for styling.
- Properties are alphabetical within a rule; a comment says what a rule is for, when its selector doesn't.
- Each partial `@use "../variables" as v;` for the shared values.
- **Adding a component's styles**: a new `theme/components/_<component>.scss`, `@use`d from `_main.scss` in
  alphabetical order.
