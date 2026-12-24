# `web`

The Vite app that serves the site: `index.html` with the page's title (`Adam · vainavicz.dev`), its description for
search results and link previews, and the `#root` element; and `src/main.tsx`, which imports the
site's stylesheet and starts the workbench. It holds no features of its own.

Package dependencies: `@app/workbench`, `@areas/workspace`, `@common/ui`, `@projects/atom-forms`,
`@projects/atom-workbench`, `@projects/records-bot`, `@projects/shrub-core`,
`@projects/vainavicz-dev`, `sass-embedded` (which Vite compiles `@common/ui`'s SCSS with).

## How it works

`main.tsx` imports `@common/ui/theme/_main.scss` — the one stylesheet, fonts included — then calls
`WorkbenchBootstrapper.start({ bootstrappers: [...] })`. An area or a project joins the site by adding its
bootstrapper to that list, imported from its package: today `WorkspaceBootstrapper` (`@areas/workspace`),
`AtomFormsProjectBootstrapper` (`@projects/atom-forms`), `AtomWorkbenchProjectBootstrapper`
(`@projects/atom-workbench`), `RecordsBotProjectBootstrapper` (`@projects/records-bot`),
`ShrubCoreProjectBootstrapper` (`@projects/shrub-core`) and `VainaviczDevProjectBootstrapper`
(`@projects/vainavicz-dev`). The order of the projects in the Manifest comes
from each project's `order`, not from this list. `@projects/vainavicz-dev` shows `main.tsx` word for word, so a change
here is copied to its `source.ts` too, and an import added or taken out is added to or taken out of its `modules.ts` and
`package.json`, which its chart runs the file against; its tests fail until both match.

The workspace packages are imported from their built `dist/`, so run `yarn build` at the root before `yarn dev`.

The dev server runs on port 3003 (`strictPort`), clear of atom.workbench (3001) and atom.forms (3002).

## Previews

`public/previews/<project>/` holds the projects' preview pages, each a static site built elsewhere that a project
frames: today `atom-forms/`, atom.forms' `packages/examples/02-preview`, framed at `/previews/atom-forms/index.html`.
Vite serves `public/` as it is, in `yarn dev` and in the build, so a page there is never bundled with the site.

**It is generated, and committed.** `yarn previews` at the root builds the page and copies it over whatever was there;
don't edit the files by hand. It is committed so the site deploys from this repository alone, since atom.forms isn't
published. The page's paths are relative (it is built with `base: "./"`), so it works from this folder.

## Chunk names

`vite.config.ts` names each lazy chunk after the workspace package it comes from and the file it starts at
(`atom-forms-module`, `atom-forms-preview`, `workspace-project`), since Vite would otherwise name it after the file
alone and every area's are `module` and `index`. A chunk whose name would repeat its package is just the package
(`workbench`), and one from a dependency is named after the dependency (`sucrase`, which the workspace loads the
first time a visitor edits a file or opens vainavicz.dev, whose chart compiles its file; `@scope/name` would be
`scope-name`). Only the production build has chunks; `yarn dev` serves every file by its own path.

**To do: a shared chunk's name.** A chunk shared by several others has no file it starts at, so `nameChunk` leaves it
Vite's own name, after one of the modules in it, which moves as the code does: the 131 kB chunk the page loads up
front was `services` (with `lib` beside it) until the workbench drew its areas' routes itself, and is `not-found`
since. Giving shared chunks a steady name (`shared`) in `nameChunk` would stop that.
