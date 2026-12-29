/** The code of the page's *Use it*: an event and the ways of listening to it, then a value that says when it changes. */
export const sample = `import { EventEmitter, ObservableValue } from "@common/event-emitter";

const saved = new EventEmitter<number>("saved");

// hand out the event and keep the emitter, so others can only listen
const onSaved = saved.event;

onSaved(count => console.log(count));
onSaved.once(() => console.log("the first time only"));
onSaved.filter(count => count % 2 === 0).on(() => console.log("even only"));
onSaved.debounce(500).on(() => console.log("once it goes quiet"));

await saved.emit(1);

// or hold a value, and hear of it only when it changes
const status = new ObservableValue("status", "draft");

status.onChanged(value => console.log(value));
status.set("published");
status.set("published"); // the same again, so nobody hears it`;
