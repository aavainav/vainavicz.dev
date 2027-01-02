/** The code the app's page shows: the whole of the reminders module, without its comment. */
export const sample = `import { IModule } from "@shrub/core";

import { CalendarModule } from "./calendar";

export class RemindersModule implements IModule {
    readonly name = "reminders";
    readonly dependencies = [CalendarModule];
}`;
