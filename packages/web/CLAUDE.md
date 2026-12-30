# `web`

The Vite app that serves the site: `index.html`, with the page's title, its description, its fonts and the `#root`
element; and `src/main.tsx`, which imports the site's stylesheet, and the devtools', and starts the workbench. It holds
no features of its own.

Package dependencies: `@app/demo`, `@app/vainavicz-dev`, `@app/workbench`, `@common/devtools`, `@common/ui`,
`sass-embedded` (which Vite compiles their SCSS with).

## How it works

`main.tsx` calls `WorkbenchBootstrapper.start({ bootstrappers })` with the site's two apps, `VainaviczDevBootstrapper`
and `DemoBootstrapper`. An app joins the site by adding its bootstrapper to that list, imported from its package.

**The fonts' stylesheet is for print until it arrives**, then for every medium (`onload`), so the page draws without
waiting for the font server.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev`. The dev
server runs on port 3003 (`strictPort`), clear of atom.workbench (3001), atom.forms (3002) and the shrub site (3004).

## Chunk names

`vite.config.ts` names each lazy chunk after the workspace package it comes from and the file it starts at
(`<package>-module`), since Vite would otherwise name it after the file alone and every module's is `module`. A chunk
from a dependency is named after the dependency. Only the production build has chunks.
