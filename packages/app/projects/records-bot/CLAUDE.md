# `@projects/records-bot`

The records bot: a demo of a bot posting what happens to a report to a chat channel, from the report's audit records,
without a field's value ever reaching it. It hears every audit record atom.forms' preview page sends the site, and
posts each workflow transition to a pretend channel, `#reports`: `Demo Citation DC-2026-0001 issued by Sergeant
Rivera`. Nothing leaves the visitor's browser; a real bot would post the same line to Slack or Teams from a server,
where its webhook address is kept.

So far the package holds the bot itself, its rules and its service. It is not yet a project the workspace opens: no
module, bootstrapper or preview, and nothing creates the bot.

Package dependencies: `@app/workbench` (`IStorageService`), `@areas/workspace` (`IRecordService`, which the records
reach the site through), `@common/event-emitter`, `@shrub/core`, `zod`; `@common/testing` for the tests.

## Files

| Path | Contents |
| --- | --- |
| `src/compose-message.ts` | The bot's rules: `composeMessage(record)`, what it posts for a record, `IMessage`, and `channel` (`#reports`). See *What it posts*. |
| `src/services/records-bot.ts` | `IRecordsBotService` / `RecordsBotService`: the bot, which hears the records, posts once per record, and keeps what it has done for the session. See *The bot*. |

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

`RecordsBotService` listens to the workspace's `IRecordService` from the moment it is made, so it hears every batch a
preview page sends, on whatever page of the site the preview is.

- **A record is posted once.** Records are told apart by `id` (atom.forms gives each a `crypto.randomUUID()`), and one
  heard before is counted `repeated` and passed over, since a record can arrive twice.
- **What it has done** (`activity`, an `IBotActivity`): its `messages`, oldest first, and its `tally` (`ITally`), each
  record heard counted as `posted`, `repeated` or `passedOver`, so `heard` is the three together. `onChanged` raises
  it after each batch heard, not for an empty one.
- **It is kept for the session**, in session storage (`IStorageService`, key `records-bot`, checked with
  `activitySchema`), so a reload keeps the channel; a kept value that doesn't pass starts it afresh. The ids heard are
  kept in memory only: a reload loads the page that raised them afresh, so past one only the records posted need
  remembering, and the bot starts knowing those.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's, the workspace's and the shared
packages' source through the vitest aliases, as the other projects' do.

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
  Each test clears session storage after itself.
