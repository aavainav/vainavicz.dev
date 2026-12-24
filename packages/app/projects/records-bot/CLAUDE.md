# `@projects/records-bot`

The records bot, as a project the workspace opens: a demo of a bot posting what happens to a report to a chat
channel, from the report's audit records, without a field's value ever reaching it. It hears every audit record
atom.forms' preview page sends the site, and posts each workflow transition to a pretend channel, `#reports`: `Demo
Citation DC-2026-0001 issued by Sergeant Rivera`. Nothing leaves the visitor's browser; a real bot would post the same
line to Slack or Teams from a server, where its webhook address is kept.

One shrub module that registers the bot (`RecordsBotService`) and the project through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`records-bot`, fourth in `order`, kind `"demo"`),
the file `/project/records-bot` shows (`records-bot/compose-message.ts`), and what it draws beside it.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/devtools` (`IDevtoolsConfiguration`),
`@app/workbench` (`IStorageService`), `@areas/workspace` (`IRecordService`, which the records reach the site through,
and `PreviewFrame`), `@common/event-emitter`, `@common/module-loader` (`IModuleBootstrapper`), `@common/react` (for
`useService`), `@shrub/core`, `zod`;
`@common/testing` for the tests. Its styles are `@common/ui`'s `_records-bot.scss`.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, module, and the folder of the file it shows).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `RecordsBotProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The bootstrapper: its module's name, `project-records-bot`, and the lazy import of it. |
| `src/module.ts` | `RecordsBotProjectModule`, `name: "project-records-bot"`. Registers `RecordsBotService` in `configureServices`; in `configure`, makes the bot, so it listens from the site's start (see *The bot*), registers its `onChanged` with the devtools' event log (`IDevtoolsConfiguration.registerEvent`, as `heard 2 · posted 1`), and registers the project. |
| `src/compose-message.ts` | The bot's rules, and the file the project shows: `composeMessage(record)`, what it posts for a record, `IMessage`, and `channel` (`#reports`). See *What it posts*. |
| `src/source.ts` | The text of `records-bot/compose-message.ts`, as a template string: `src/compose-message.ts`, word for word, its backticks and `${` escaped. A change to that file is copied here by hand (`source.test.ts` fails until it is). |
| `src/services/records-bot.ts` | `IRecordsBotService` / `RecordsBotService`: the bot, which hears the records, posts once per record, and keeps what it has done for the session. See *The bot*. |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `records-bot-preview` chunk: the channel, over atom.forms' page. See *The channel*. |

## The file

The file is the bot's rules, `compose-message.ts`: what it reads of a record and the line it posts. **It is not
editable**: the bot runs in the site, not in the preview's page, so an edit would have nothing to run in.

## What it posts

`composeMessage(record)` answers the message for a record, or `undefined` to pass it over. A record comes from a
page, so it is checked (`transitionSchema`, zod) for what the bot reads, and only that: a `workflow-transition`
record's `id`, `at`, `transition`, `title`, the form's `name` and `reportNumber` (atom.forms' audit record carries
both since `IAuditFormIdentity.reportNumber` and `ITransitionTaken.title`), and who acted (`by`: `name`, `rank`). **Not
the transition's `note`**, which someone typed and could name a person. Anything else, or anything that doesn't pass,
is passed over.

- **The report**: its form's name and number, `Demo Citation DC-2026-0001`, or `(unnumbered)` without one.
- **What happened**, by the transition's name (`verbs`): `issue` is `issued`, `submit` is `submitted for review`. One
  with no words here goes by its workflow's title (`: Approve`), else its own name; `Object.hasOwn`, so a transition
  named as something every object has (`toString`) is one of those, not a match.
- **Who**: `by Sergeant Rivera`, rank and name, the name alone without a rank, and left out when the record names no
  one.

## The bot

`RecordsBotService` listens to the workspace's `IRecordService` from the moment it is made, and **the module makes it
in `configure`** (`services.get`, as the workbench makes its theme service), not when its page first draws. So it
hears every batch a preview page sends from the site's start, on whatever page of the site the preview is: a citation
issued on atom.forms' own page is in the channel when the visitor opens the bot's.

- **A record is posted once.** Records are told apart by `id` (atom.forms gives each a `crypto.randomUUID()`), and one
  heard before is counted `repeated` and passed over, since a record can arrive twice.
- **What it has done** (`activity`, an `IBotActivity`): its `messages`, oldest first, and its `tally` (`ITally`), each
  record heard counted as `posted`, `repeated` or `passedOver`, so `heard` is the three together. `onChanged` raises
  it after each batch heard, not for an empty one.
- **It is kept for the session**, in session storage (`IStorageService`, key `records-bot`, checked with
  `activitySchema`), so a reload keeps the channel; a kept value that doesn't pass starts it afresh. The ids heard are
  kept in memory only: a reload loads the page that raised them afresh, so past one only the records posted need
  remembering, and the bot starts knowing those.

## The channel

The preview draws the channel the bot posts to, in the workspace's own classes for its bar, over atom.forms' preview
page, so a visitor can issue a citation and watch the line arrive above it:

- **The bar**: the channel's name, `#reports`, and the tally (`Heard 2 · posted 1 · repeated 0 · passed over 1`); a
  narrow screen puts the tally under the name.
- **A line** saying what the bot hears and posts, what to do in the page below, and where a real bot would post from.
- **The messages**, oldest first: each its author (`records-bot`), its time by the visitor's clock (a `time`, its
  `dateTime` the record's `at`), and what it says. The list is a `role="log"`, so a screen reader hears each message as
  it is posted; past 240px it scrolls, kept at its newest.
- **Sent as**: the latest message as a real bot would send it, `{"text":"..."}`, the body Slack's incoming webhooks
  take; until there is one, `Nothing posted yet.`
- **atom.forms' page, as built**, in the workspace's `PreviewFrame` (`/previews/atom-forms/index.html`), whose audit
  records the frame hands to `IRecordService`. The file isn't editable, so the preview takes no props, and gives the
  frame its own text as both `source` and `written`: the page always runs as built.

It draws the bot's `activity` as it is, then follows `onChanged`, reading it again once it listens, so it never misses
a batch heard in between. Element ids, for the tests: `records-bot-preview`, `records-bot-preview__tally`,
`records-bot-preview__messages`, `records-bot-preview__payload` and `records-bot-preview__hint`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the devtools', the workbench's, the workspace's and the
shared packages' source through the vitest aliases, as the other projects' do.

- `records.ts` is the tests' helper, not a test: `createTransition(changes)`, a record as atom.forms' preview sends one
  when Sergeant Rivera issues Demo Citation DC-2026-0001, every key of it (`from`, `to`, `role` and the rest the bot
  never reads), with the changes laid over it.
- `compose-message.test.ts`: a citation issued; a crash report submitted for review; a transition with no words here
  named by its title, else its name, `toString` among them; a report with no number, someone with no rank, and no one;
  a note left out; and another kind of record, a transition with no name, and what isn't a record passed over.
- `records-bot-service.test.ts`, over a real `RecordService` and `StorageService`: transitions posted oldest first and
  counted; a record arriving twice in a batch and again later posted once; records that aren't transitions passed over
  and counted; `onChanged` after each batch and not for an empty one; what it did kept for the session, a new bot
  starting there and counting a record it posted as repeated; and a kept value that isn't its activity passed over.
- `preview.test.ts` draws the channel over a real bot, `RecordService`, `StorageService`, `ThemeService` and
  `CompileService`: nothing posted, the tally at nought, and atom.forms' page framed as built in the site's theme; a
  batch the framed page sends, as a `message` from its window, posted as the bot hears it, with its time, the tally,
  and what a real bot would send; and what the bot posted before the channel was drawn there at once, what it posts
  after following it.
- `source.test.ts`: `source` is `compose-message.ts`, word for word, read from a path built from `import.meta.url`
  with Node's types brought in (`/// <reference types="node" />`), as `@projects/vainavicz-dev`'s is.

The tests clear session storage after themselves; the preview's clear local storage and `data-theme` too.

The bot made in `configure`, and the records from a real frame, are checked in a browser: `yarn build`, then
`/project/atom-forms`, issuing the citation, and `/project/records-bot`.
