# `web`

The Vite app that serves the site: `index.html` with the `#root` element, and `src/main.tsx`, which imports the
site's stylesheet and starts the workbench. It holds no features of its own.

Package dependencies: `@app/workbench`, `@areas/workspace`, `@common/ui`, `@projects/atom-forms`,
`@projects/atom-workbench`, `@projects/vainavicz-dev`, `sass-embedded` (which Vite compiles `@common/ui`'s SCSS with).

## How it works

`main.tsx` imports `@common/ui/theme/_main.scss` — the one stylesheet, fonts included — then calls
`WorkbenchBootstrapper.start({ bootstrappers: [...] })`. An area or a project joins the site by adding its
bootstrapper to that list, imported from its package: today `WorkspaceBootstrapper` (`@areas/workspace`),
`AtomFormsProjectBootstrapper` (`@projects/atom-forms`), `AtomWorkbenchProjectBootstrapper`
(`@projects/atom-workbench`) and `VainaviczDevProjectBootstrapper` (`@projects/vainavicz-dev`). The order of the
projects in the Manifest comes from each project's `order`, not from this list.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev`.

The dev server runs on port 3003 (`strictPort`), clear of atom.workbench (3001) and atom.forms (3002).

## Chunk names

`vite.config.ts` names each lazy chunk after the workspace package it comes from and the file it starts at
(`atom-forms-module`, `atom-forms-preview`, `workspace-project`), since Vite would otherwise name it after the file
alone and every area's are `module` and `index`. A chunk whose name would repeat its package is just the package
(`workbench`). Only the production build has chunks; `yarn dev` serves every file by its own path.
