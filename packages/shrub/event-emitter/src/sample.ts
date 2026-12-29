/** The code of the page's *Use it*: an event, and the ways of listening to it. */
export const sample = `import { EventEmitter } from "@common/event-emitter";

const saved = new EventEmitter<number>("saved");

// hand out the event and keep the emitter, so others can only listen
const onSaved = saved.event;

onSaved(count => console.log(count));
onSaved.once(() => console.log("the first time only"));
onSaved.filter(count => count % 2 === 0).on(() => console.log("even only"));
onSaved.debounce(500).on(() => console.log("once it goes quiet"));

await saved.emit(1);`;
