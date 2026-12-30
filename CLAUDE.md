# vainavicz.dev

A showcase of apps built from small modules, front end only: React + TypeScript, a workbench shell that each part of the
site plugs into as an `@shrub/core` module, wired together with shrub's DI. It is being rebuilt from the shell up.

A second site is being built beside it, in `packages/shrub`: a showcase of modules for @shrub/core, on the same loader.

## Layout

| Path | What it is |
| --- | --- |
| `packages/app/demo` | `@app/demo`: a demo app made of sample modules, so the site has more than one app to show. |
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

Agents make a change and review it, then Adam gives the final approval. An agent never pushes to `main`.

1. **Agree what the change is for.** Each change has one purpose, small enough to review in one sitting. If the request
   leaves open something that would change the result, ask before starting. Otherwise go ahead: edits need no approval
   of their own.
2. **Make it on a branch.** Fix a bug at its cause, starting with a test that fails because of it. If the work turns out
   to reach further than what was asked, say so before going on.
3. **Check it.** Go through "Before a change is done" in [CODING-STANDARDS.md](CODING-STANDARDS.md).
4. **Open a pull request.** Say what the change is for, how it was checked, and what you are least sure of.
5. **Have an agent that didn't make the change review it.** It reads the whole change, tries what it can, and asks
   whether the change does its job, follows the coding standards, and could be simpler. It puts its findings on the pull
   request.
6. **Settle the review.** Whoever made the change fixes each finding, or replies with why it is better left. A fix that
   goes beyond the findings is reviewed again.
7. **Wait for Adam.** Say that the pull request is ready, with anything still in doubt. Only Adam approves the merge.

### When you find a bug

When you find a bug that isn't part of the change you're making, don't fix it there: open a GitHub issue for it, so that
it isn't lost and the change keeps its one purpose. This goes for whoever makes a change and whoever reviews it. A bug
in the change itself is fixed in its pull request, with no issue.

- Look through the open issues first. If the bug is already there, add what you found to that issue.
- Confirm the bug before you open the issue. If you can't, say in the issue what is still a guess.
- Give the issue the `bug` label and a title that says what goes wrong. In it, say how to make the bug happen, what
  happens, what should happen, and where in the code it comes from, if you know.
- This repo is public. Leave out secrets and personal details. Tell Adam about a security hole in your conversation
  with them, not in an issue, a pull request or a commit.
- Link the issue when you say that your work is ready. Leave the fix until Adam asks for it. If the bug
  stops you from finishing your change, tell Adam straight away and ask how to go on.

## Conventions

Code follows atom.forms' style, written out in [CODING-STANDARDS.md](CODING-STANDARDS.md). Read it before writing
code here.
