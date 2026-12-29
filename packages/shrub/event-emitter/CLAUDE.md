# `@shrub-app/event-emitter`

The shrub site's module for `@common/event-emitter`: its page, with what the package is for, the code to use it with
and a demo. The first module on the site that isn't a trial. The package itself is plain TypeScript, not a shrub
module, so this one is here to give it a page; the package knows nothing of it.

Module dependencies: `WorkbenchModule`. Package dependencies: `@common/event-emitter`, `@common/react`,
`@shrub-app/workbench`, `@shrub/core`. The demo's styles are `@shrub-app/ui`'s (`_event-demo.scss`).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | `EventEmitterBootstrapper`, which the web app's `main.tsx` lists, and nothing else, so the module loads as a chunk of its own. |
| `src/module.ts` | `EventEmitterModule`, `name: "event-emitter"`, in the `events` category. Registers `IListeningService`, and its page in its `configure`. |
| `src/components/event-demo.tsx` | The demo: a button that raises an event, over how often each way of listening has heard it. |
| `src/sample.ts` | The code under *Use it*. It is text, so nothing checks it: change it with the package's API. |
| `src/services/listening.ts` | `IListeningService`, behind the demo: the event, a listener for each way of listening in the sample (`on`, `once`, `filter`, `debounce`), and how often each has heard it. |

## How it works

The demo listens while its page is open: `listen()` starts every listener afresh as the page draws it, and what it
answers is removed as the page closes, so `once` can hear a first time again.

## Element ids

`event-emitter__raise`, and `event-emitter__<listener>` on each listener's row.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the workbench's and the `@common` packages' source
through the vitest alias. `module.test.ts` starts the site with the module alone, at its page's address, and works its
demo. `listening-service.test.ts`: what each way of listening hears, and that nothing is heard once stopped.
