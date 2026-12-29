# `shrub-web`

The Vite app that serves the shrub site: `index.html`, with the page's title, its description, its fonts and the
`#root` element; `src/main.tsx`, which imports the site's stylesheet, and the devtools', and starts the workbench; and
`src/trials.ts`, the trial modules, with their demo, `src/trial-demo.tsx`. It holds no features of its own.

Package dependencies: `@common/devtools`, `@shrub-app/event-emitter`, `@shrub-app/ui`, `@shrub-app/workbench`,
`sass-embedded` (which Vite compiles their SCSS with).

## How it works

`main.tsx` calls `WorkbenchBootstrapper.start({ bootstrappers: [...] })`. A module joins the site by adding its
bootstrapper to that list, with its category (`ISiteModuleBootstrapper`).

**`event-emitter` is the first real module, and five trials stand in for the rest**, to watch the site load with, at
least one to each category with no module of its own: four arrive, from one second (`quick`) to six (`slow`), and
`broken` fails after three. Each that arrives registers a page that says so, with a sample and a demo, which has a
button to break it. They do nothing else, and `trials.ts` and `trial-demo.tsx` go once every category has a module.

**The fonts' stylesheet is for print until it arrives**, then for every medium (`onload`), so the page draws without
waiting for the font server. A stylesheet for the screen keeps the page blank until it answers.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev-shrub`.
The dev server runs on port 3004 (`strictPort`), clear of atom.workbench (3001), atom.forms (3002) and vainavicz.dev
(3003).

**The build script is `build-shrub`**, not `build-web`, so Netlify's `yarn build && yarn build-web` bundles
vainavicz.dev alone.
