# `shrub-web`

The Vite app that serves the shrub site: `index.html`, with the page's title, its description and the `#root` element;
and `src/main.tsx`, which starts the workbench. It holds no features of its own.

Package dependencies: `@shrub-app/workbench`.

## How it works

`main.tsx` calls `WorkbenchBootstrapper.start({ bootstrappers: [...] })`. A module joins the site by adding its
bootstrapper to that list, which is empty for now.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev-shrub`.
The dev server runs on port 3004 (`strictPort`), clear of atom.workbench (3001), atom.forms (3002) and vainavicz.dev
(3003).

**The build script is `build-shrub`**, not `build-web`, so Netlify's `yarn build && yarn build-web` bundles
vainavicz.dev alone.
