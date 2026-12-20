# `web`

The Vite app that serves the site: `index.html` with the `#root` element, and `src/main.tsx`, which loads the shrub
modules. It holds no features of its own.

Package dependencies: `@common/react`, `@shrub/core`.

## How it works

`main.tsx` is a placeholder for now: it loads `ReactModule` with one inline module that renders a paragraph, which
proves the shrub loader, the DI container and the react module boot the page. It will start the workbench instead
once `@app/workbench` exists.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev`.

The dev server runs on port 3003 (`strictPort`), clear of atom.workbench (3001) and atom.forms (3002).
