# vainavicz.dev

A showcase of apps built from small modules, front end only: React + TypeScript, a workbench shell that each part of the
site plugs into as an `@shrub/core` module, wired together with shrub's DI. It is being rebuilt from the shell up.

A second site is being built beside it, in `packages/shrub`: a showcase of modules for @shrub/core, on the same loader.

## Layout

| Path | What it is |
| --- | --- |
| `packages/app/vainavicz-dev` | `@app/vainavicz-dev`: vainavicz.dev, this site, as one of the apps it shows. |
| `packages/app/workbench` | `@app/workbench`: the shell the site's modules load into. |
| `packages/common/*` | Shared packages, copied from atom.forms: `event-emitter`, `react`, `react-router`, `testing`; and the site's own `module-loader`, which loads the shrub modules in place of shrub's loader, every module's chunk downloading at once, and records each module's status. |
| `packages/common/devtools` | `@common/devtools`: devtools for any app that loads its modules with `module-loader`: its modules as a map and a list, and a page for each. Being built; it exports `DevtoolsModule`, which adds the page at `/devtools`. |
| `packages/common/ui` | `@common/ui`: the site's look in SCSS: its colours, its font stacks, each component's styles. |
| `packages/shrub/*` | The shrub site: `workbench` (`@shrub-app/workbench`), the shell its modules load into; `event-emitter` (`@shrub-app/event-emitter`), its module for `@common/event-emitter`; `ui` (`@shrub-app/ui`), its look in SCSS; and `web` (`shrub-web`), its Vite app. Deployed to shrub.vainavicz.dev from its own Netlify site. |
| `packages/web` | The Vite app: `index.html` and the `main.tsx` that loads the shrub modules. |
| `netlify.toml` | Shared Netlify settings: Node 24, and every address that isn't a file answered by `index.html`, as the pages are drawn in the browser. Each site's build command and publish folder live in its Netlify dashboard: the portfolio runs `yarn build && yarn build-web` and publishes `packages/web/dist`; shrub runs `yarn build && yarn build-shrub` and publishes `packages/shrub/web/dist`. |

## Commands

| Command | What it does |
| --- | --- |
| `yarn install` | Installs and links the workspaces. |
| `yarn build` | Compiles every package to its `dist/`, in dependency order. The web app imports those, so run it before `yarn dev`. |
| `yarn dev` | Serves the web app on port 3003. |
| `yarn dev-shrub` | Serves the shrub site on port 3004; run `yarn build` before it too. |
| `yarn build-web` | Type-checks and bundles the web app. |
| `yarn build-shrub` | Type-checks and bundles the shrub site. |
| `yarn test` / `yarn test-types` | Runs every package's tests / type-checks them. |
| `yarn clean` | Removes every package's build output. |

## How changes are made

- Work is split into small steps, each a handful of files that can be reviewed in one sitting.
- Before any file is created, edited or deleted, the change is shown to a human, who approves it first.
- After each step: build, test, say what changed, and stop for review before the next.

## Conventions

Code follows atom.forms' style, written out in [CODING-STANDARDS.md](CODING-STANDARDS.md). Read it before writing
code here.
