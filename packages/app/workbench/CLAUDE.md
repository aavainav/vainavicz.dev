# `@app/workbench`

The shell of the site, which its modules load into: a header, with links to the pages that aren't apps and to Adam's
GitHub, the main area, with the page the address opens, and a footer. The front page is the list of apps and the
headline over a drawing of the app chosen, and each app has a page of its own. `WorkbenchModule` owns the router and
renders the app, and draws before any module has arrived.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@app/devtools`,
`@common/event-emitter`, `@common/module-loader` (which loads the site, and records what each app needs),
`@common/react`, `@common/react-router`, `@shrub/core`, `react-router`.
Its styles are `@common/ui`'s, not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every module whose bootstrapper it is given (`@common/module-loader`'s `IModuleBootstrapper`) as its chunk lands. The web app's `main.tsx` calls it. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers `IAppService`, `IDrawingService` and `IDrawingPickerService`, registers the drawings with the picker, adds the site's routes, then renders the app. |
| `IWorkbenchConfiguration` | How a module plugs in: `registerApp(app)`, called in its `configure`, adds an app to the site. |
| `IApp` | An app, as its module registers it: its `id`, the name of its module; its `title`, as the site shows it; and its `page`, if it has one. |
| `AppDescription`, `AppFacts`, `AppFact`, `AppModules`, `AppSample` | The parts an app builds its page from: what it is; its facts, each with a name, which can link off the site; the modules it needs, given its id; and a piece of its code, with the file it is from. |
| `ISiteApp` / `IAppModule` | An app as the site holds it: an `IApp` with its `modules`, each a `name` and a `tone`, the number of its colour. |
| `IAppService` / `AppService` | Holds the site's apps: `apps`, an `IObservableValue`, is every one registered so far, in the order `main.tsx` lists them, and changes as one is added; `chosen`, another, is the id of the app chosen, and `choose(id)` chooses one. |

## How it works

- **The shell is in the main bundle and waits for no module**, so it draws as soon as the main bundle has configured;
  `start` resolves once every module has loaded or failed.
- **The shell draws every address**: the devtools at `/devtools`, an app's page at `/app/<id>` (`AppPage`), and the
  front page (`FrontPage`) at `/` and any other, as there is no not-found page. An app adds no route of its own: one
  route serves them all, so the router is built before any app has arrived, and an app has a page as soon as it
  registers. The route of the shell, `workbench`, has no path: with `/` it would answer the front page's address itself,
  with nothing in it.
- **An app draws its own page**: the `page` it registers with is a component, which `AppPage` shows under the app's
  title and the way back. The app can build it from the parts the workbench exports, so that pages look alike, or from
  anything else. `AppModules` reads the app's modules, so an app never lists its own. An app that registers no `page`
  has its name, and that there is more to come. One whose page throws as it draws says so under its title, and the rest
  of the site stays (`ErrorBoundary`). Until the app registers, the page says that it is loading, or that it didn't
  load, from the loader's record of the modules `main.tsx` lists, and that there is no app at an address none has. A
  page opened by a link (`IReactRouterService.getNavigationType`) takes the focus to its title, as the link followed is
  gone with its page.
- **A page a link opens starts at its top**, and going back returns to where the last one was scrolled
  (`ScrollRestoration`, in the shell).
- **The app's name in the drawing links to its page**, so there is no link when the drawing doesn't load.
- **A page that isn't an app is linked from the header**, in `workbench-links`, on every page of the shell; the list of
  apps on the front page is for apps alone. The devtools are the only one so far. The link to the page open is
  underlined, and has `aria-current`, on a module's page in the devtools too. On a phone the links have a row of their
  own, under the site's name.
- **The devtools are a page in the shell**, at `/devtools`. They are in the main bundle, though their page is a chunk of
  its own. `WorkbenchBootstrapper` lists `DevtoolsModule` after `WorkbenchModule`, which adds the shell's route, waits
  for the devtools to add theirs to it (`next`), then creates the router, as a route added after that is ignored.
- **An app is a module that registers itself.** It depends on `WorkbenchModule` and calls `registerApp` in its
  `configure`, so the site has an app once its module has loaded, and none whose module failed.
- **`AppList` shows each app as a button that chooses it**, following `IAppService` through `useObservableValue`: its
  name, over a `ModuleDot` for every module it needs. The chosen app has `aria-pressed`, and is in italics at full
  strength; the others are upright and dimmed. An app's dots are one image to a screen reader, whose label names the
  modules.
- **`ModuleKey` names the chosen app's modules under the headline**, each beside its `ModuleDot`. Only a phone shows it,
  in `@common/ui`'s styles, as the drawing there has no room for the names.
- **`StatusLine` says how far the site has loaded**, at the left of the footer: that the shell is ready, then how many
  apps have registered. It has `role="status"`, so a screen reader reads it out as it changes. An app whose module
  failed isn't counted, as it never registers.
- **An app's modules are read, never listed.** `AppService` asks `IModuleStatusService.getModuleDependencies` for every
  module the app needs, all the way down, the nearest first. The loader records them before the app's `configure` runs,
  so they are there as it registers.
- **A module has one tone in every app**, from `0` to `9`: its place in the loader's record, leaving out the registered
  apps, modulo ten. `@common/ui` has a colour for each, `--ui-module-<tone>`. The tones of every app are worked out
  again as one registers. An app that another app needs takes a place after every other module.
- **The apps are in the order `main.tsx` lists them**, whichever registers first: `AppService` takes it from the
  loader's record. An app whose id isn't a module's name there goes after the others.
- **The first of the apps registered is chosen**, until the visitor chooses one (`choose`). So an app that lands early
  is chosen only until one listed before it registers. An id no app has is passed over.
- **The drawings are worked out in `src/drawings/`**, as pure functions that know nothing of React, services, names or
  colours. The interfaces they share are in `src/models/`, with the ones the components use in its `drawing.ts`, and an
  interface that a single drawing file keeps to itself stays in that file. An `IDrawing` has the sky, the scenery in
  front of it, both behind its parts and kept apart so that they can appear at different times, the core, which is
  Shrub, where the app's name goes, and `createParts(count)`, which gives a part for each module, with its lines, any
  shapes and stars over them, and where its name goes: only the parts depend on the app, so the rest is made once.
  `sky.ts` draws the stars behind every drawing, the same ones each time, and `moon.ts` a moon; `numbers.ts` has the
  sums they share. `planet.ts` is for any planet: it cuts one into bands, draws lines on the side of it that faces us,
  has the ripple of a line of cloud, places the names, and shares six belts out among one to six modules. `jupiter.ts`
  is Jupiter: `createJupiter()`. Up to six modules it is the handoff's drawing; past six, each has a band as high as the
  others, and the storm and the ovals stay where they are, in the band their middle is in. `atom.ts` is the atom:
  `createAtom()`. Each module has an orbit, with an electron at one end. Up to six modules it is the handoff's drawing;
  past six, the orbits are turned evenly. `solar-system.ts` is a solar system from straight above:
  `createSolarSystem()`. Shrub is the sun, and each module is a world with its moons, on an orbit of its own; the six
  kinds of world are used in turn. Up to six modules it is the handoff's drawing, but that the belt of rock is always in
  one place, as scenery, so the orbits for one and five are moved clear of it. Past six, half the orbits are inside the
  belt and half outside, evenly spaced on each side, the worlds are smaller, and each goes where it and its name have
  the most room. `electric-globe.ts` is the Earth at night, from over the Atlantic: `createElectricGlobe()`. Shrub is
  the power station, and each module a great city, with a power line from Shrub and a power grid that joins the cities
  nearest to it. Up to six modules share out the handoff's six cities, though which few neighbours have an extra line
  between them is its own. Past six, each has a city of its own, the six and then the largest others well apart from
  them; the grids are smaller, and the names are evenly spaced down both sides, in an order that keeps the lines to them
  out of each other's way. A grid is one line that goes along every link and back, so that it is one element, and one
  more for each group of cities too far off to join. `coastlines.ts` has the world's coastlines, from Natural Earth, and
  `cities.ts` the 5,200 cities it lights, from [GeoNames](https://www.geonames.org), whose licence, [CC BY
  4.0](https://creativecommons.org/licenses/by/4.0/), asks for credit: keep it here and in that file. `windows.ts` is
  windows of code: `createWindows()`. Shrub is a window in the middle, and each module another, wired to it, with a
  symbol in it; the six symbols are used in turn. Up to six modules it is the handoff's drawing, but for a few details,
  such as the sharp corners of the first symbol's brackets. Past six, the windows shrink and go on two ovals by turns,
  evenly round Shrub, so that no wire goes behind another window, turned to whichever of eight positions leaves the most
  room. Shrub's window is the core's `shapes`, over a disc that doesn't show and only holds its label. `chord.ts` is a
  chord held on one string: `createChord()`. Shrub is in the middle of the string, and each module is a wave along it,
  with half a wave more than the one before, quieter echoes inside it, and a dot on one of its crests. Up to six modules
  it is the handoff's drawing. Past six, each new wave has one echo fewer until there are none, the dots are spread
  evenly along both sides of the string, at the edge of the waves, and the names grow away from the middle. `saturn.ts`
  is Saturn, tipped over: `createSaturn()`. Up to six modules it is the handoff's drawing. Past six, each has a band as
  high as the others, but that the one the rings pass over is higher by what they hide, so that no band is wholly behind
  them; the names are evenly spaced down both sides, just outside the planet and its rings. The rings in front are the
  core's `front`, over an area that hides the planet, and those behind are scenery. `trains.ts` is trains of satellites
  over the Earth: `createTrains()`. Shrub is the Earth, whose horizon is along the bottom, and each module a train that
  follows its curve, one over another, to the right and to the left by turns, with its name past its leader. Up to six
  modules it is the handoff's drawing, which has six trains to share out, but that the towns are in places of their own.
  A seventh goes over them; past that, they close up evenly to fit under it, and the leaders on each side go into line,
  to keep the names apart. The Earth is scenery: its sky has no stars where it is, rather than an area that hides them,
  and Shrub's disc doesn't show, and only keeps the Earth's lines off the label. `land.ts` has what drawings of the
  Earth share: the places along a coast, and the outline of its land on the side facing us. `area.ts` is for any area
  with an outline: whether a point is inside it, and cutting a line or another area to it. `shapes.ts` has what drawings
  share: dots, points round a circle, moving a shape, turning a point about another, how far apart two points are, which
  side of a line a point is on, and the gap between two boxes.
- **`Drawing` shows the drawing picked, of the chosen app**, behind the list and the headline, and is empty until it
  arrives. `DrawingCanvas` draws it: the sky, the scenery, a part for each module in its colour, Shrub, then a mark for
  each part, its name and any shapes, circles and lines, which are over the lines of every part. Shrub is its disc, then
  any shapes the drawing has over it, then its label. What the drawing has in front of its parts goes under Shrub, with
  its halo. A filled circle or line hides what is behind it. A name that leans only partway to a side goes wholly to it.
  The drawing stays, and only the parts are made again for another app. With no modules it shows Shrub and the app's
  name; with no app, only Shrub. All but the app's name, which is a link, is one image to a screen reader, whose label
  names the app and its modules. It hands its elements to `DrawingService` before the browser paints, so it builds up as
  it first shows, and only the parts do again for another app; one that registers without being chosen changes nothing.
  Pointing at Shrub dims the parts and their shapes, in `@common/ui`'s styles alone.
- **`DrawingPickerService` holds the drawings, and picks and loads the one shown.** `WorkbenchModule` registers every
  drawing with it as it configures, as an `IDrawingRegistration`: its theme, and the lazy import of its code, so each is
  a chunk of its own. Then it has it pick, once: a theme at random, then a drawing from it. So a page keeps one drawing
  until it is loaded again, and downloads only that one's code. It does so at any address, the devtools' too, so that it
  starts as early as it can. Nothing is remembered, so the same drawing can come up twice running. If the code doesn't
  arrive, the rest of the page works as it would, `StatusLine` says so in place of the apps, and the error is in the
  console.
- **`DrawingService` builds a drawing up**, by changing the styles of the elements it is given: `drawShrub` fades Shrub
  in, then what is around it, and `drawParts` draws the modules in one at a time, each with its mark, once Shrub is
  nearly there. Each answers a function that stops it. Past six modules they start closer together, so any number takes
  as long as six. A finished element keeps no style, and no frame is asked for. With reduced motion it is finished at
  once.
- It renders `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's components can `useService`.

## Element ids

`workbench`, `workbench-header`, `workbench-header__brand`, `workbench-header__github`, `workbench-links`,
`workbench-links__devtools`, `workbench-main`, `workbench-drawing`, `workbench-drawing__core`, `workbench-drawing__app`,
`workbench-apps`, `workbench-apps__<app>`, `workbench-headline`, `workbench-key`, `workbench-app`,
`workbench-app__back`, `workbench-app__title`, `workbench-app__text`, `workbench-app__description`,
`workbench-app__facts`, `workbench-app__failed`, `workbench-app__modules`, `workbench-app__sample`, `workbench-footer`,
`workbench-status`. They are for tests; styling is by the BEM classes `@common/ui` defines.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias.
`workbench-bootstrapper.test.ts` starts the site as `main.tsx` does: the shell's parts, in order; the header's link to
the devtools; the headline; the shell at any address; every drawing registered, under the id of what it loads; one
drawing picked, and the shell drawn before it has arrived; and the shell drawn before a listed module has arrived, which
is then configured once it lands. `devtools.test.ts`: the devtools opened at their own address, in the shell, counting
the modules as they load, with their link in the header marked as the page open; and the shell drawn when they fail to
configure, with the link unmarked on the front page. `workbench-module.test.ts`: an app registered through the
workbench's configuration. `app-service.test.ts`: the apps held, and all of them raised as one registers; the modules of
an app that needs one, six and twelve; the tone of a module two apps share, and of an app another needs; the first app
chosen, then another; the apps in the loader's order, whichever registers first, and one it hasn't heard of last; and
the choice moved to the first app when it registers late, unless the visitor has chosen. `app-page.test.ts`: a page
opened from the drawing, and closed; one opened before its app has arrived; the page an app registered, built from the
workbench's parts, an app that registered none, and one whose page throws; an app that doesn't load; and an address with
no app. `app-list.test.ts`: the names of the apps, in order; their modules' dots, in their colours, and the label that
names them; an app with none; the first app chosen, then the one clicked; and one added as it registers.
`planet.test.ts`: the bands' edges and rim where the handoff's Jupiter has them; bands of even height, from one to
twenty; and lines cut where they go behind the planet. `jupiter.test.ts`: a part for each module, from none to twenty,
and the same ones each time; the names, and the number of lines, of the handoff's Jupiter up to six modules; room
between the names up to forty; the storm in one part; the hooks of cloud inside one band; Shrub, the app's name and the
moons in their places; and the sky apart from the moons. `atom.test.ts`: an orbit and an electron for each module, from
none to twenty, and the same ones each time; the names of the handoff's atom up to six modules; each orbit's shape, its
electron at the end of it and the trail behind; each name beside its electron; orbits turned evenly past six; the
electrons all the way round and clear of each other; everything inside the drawing, with room for every name up to
twenty modules; and Shrub, its beads, the app's name, the faint orbits and the dial in their places.
`solar-system.test.ts`: an orbit and a world for each module, from none to twenty, and the same ones each time; the
names up to six modules, the handoff's for all but one and five; the orbits, clear of the belt, and evenly spaced on
each side of it past six; the kinds of world in turn, lit by Shrub, with their moons and rings; room for every world and
name up to twenty-four modules; and Shrub, its rays, the belt and the app's name in their places.
`electric-globe.test.ts`: a part for each module, from none to twenty, and the same ones each time; the names of the
handoff's globe up to six modules; the six cities shared out, then one for each module, the largest others, well apart;
every city lit once, in the part nearest to it, the larger the stronger; the great cities' marks; the grids, of short
links; the power lines, and which way they arch; the names evenly spaced past six, with the lines to them clear of other
cities up to fifteen modules; and Shrub, the Earth, its land and the app's name in their places. `windows.test.ts`: a
window and a wire for each module, from none to twenty, and the same ones each time; the names and sizes of the
handoff's windows up to six modules; the beads on each wire, where they show; the six symbols in turn, each as large as
the handoff's and inside its window; the title bars; two rings past six; room for every window and name, and no wire
behind another window, up to twenty-two modules; and Shrub's window, its label and the app's name in their places.
`chord.test.ts`: a wave and a dot for each module, from none to twenty, and the same ones each time; the names of the
handoff's chord up to six modules; every wave inside one edge, each of a higher pitch; its wash and its echoes, fewer
past six; each dot on its wave; the dots spread evenly past six; room for every name up to twenty-four modules; and
Shrub, the string and the app's name in their places, with few stars behind the waves. `saturn.test.ts`: a part for each
module, from none to twenty, and the same ones each time; the names, and the number of lines, of the handoff's Saturn up
to six modules; every line on the planet; the storm in the first part; some of every band showing past the rings and
Shrub; the names clear of the planet and its rings, with room between them, up to twenty-four modules; and Shrub, the
rings, the moons and the app's name in their places. `trains.test.ts`: a part for each module, from none to twenty, and
the same ones each time; the names of the handoff's trains up to six modules, and its six trains shared out; each path,
which follows the curve of the Earth, and its traces, nearer to it as the trains close up; the satellites, evenly spaced
and growing to the leader, with its cross; the trains to the right and to the left by turns; a seventh over the six,
then all of them closed up; room for every name up to twenty-four modules; and Shrub, the Earth with its land, towns,
clouds and air, the sky with no stars where it is, and the app's name in their places. `land.test.ts`: a place, the
places along a coast, and the outline of land, some or all of it on the far side. `area.test.ts`: a point inside an
area, in a hollow in it and level with a corner; a line cut where it goes in and out, and one with a point on the
outline; and an area cut to another. `moon.test.ts`: a moon's disc, craters and shade. `sky.test.ts`: the same stars
each time, few of them in the clearing, none on the page's words, and those drawn alike in one group.
`drawing-picker-service.test.ts`: a theme picked before a drawing, and only the one picked loaded; the drawing held once
it arrives; and one that fails. `drawing-canvas.test.ts`: a part for each module, in its colour and with all its lines,
a part's shapes over them all, and its stars as dots, in order, and a name for each, growing away from the drawing; the
lines that hide what is behind them; what is over Shrub's disc, and in front of the parts; Shrub, the app's name, linked
to its page, and the label that says what is drawn; an app that needs no modules; no app, then the first to register;
what is drawn behind what; and another app chosen, which keeps the sky and the scenery, and builds up only its parts;
the drawing building up from the sky alone; an app that registers without being chosen; and the drawing taken down as it
builds up. `drawing-service.test.ts`: Shrub, then what is around it, then the parts in order; twenty in the time of six;
another app's parts, started partway through; reduced motion; and no frame once it is finished or stopped.
`module-key.test.ts`: the chosen app's modules by name, beside their dots; another app chosen; and no app, then the
first to register. `status-line.test.ts`: the status with no app, then one, then two; and when the drawing doesn't load.
