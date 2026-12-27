# `shrub-web`

The Vite app that serves the shrub site: `index.html`, with the page's title, its description, its fonts and the
`#root` element; and `src/main.tsx`, which imports the site's stylesheet and starts the workbench. It holds no features
of its own.

Package dependencies: `@shrub-app/ui`, `@shrub-app/workbench`, `sass-embedded` (which Vite compiles `@shrub-app/ui`'s
SCSS with).

## How it works

`main.tsx` calls `WorkbenchBootstrapper.start({ bootstrappers: [...] })`. A module joins the site by adding its
bootstrapper to that list, which is empty for now.

**The fonts' stylesheet is for print until it arrives**, then for every medium (`onload`), so the page draws without
waiting for the font server. A stylesheet for the screen keeps the page blank until it answers.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev-shrub`.
The dev server runs on port 3004 (`strictPort`), clear of atom.workbench (3001), atom.forms (3002) and vainavicz.dev
(3003).

**The build script is `build-shrub`**, not `build-web`, so Netlify's `yarn build && yarn build-web` bundles
vainavicz.dev alone.
