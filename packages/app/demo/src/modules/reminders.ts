import { IModule } from "@shrub/core";

import { CalendarModule } from "./calendar";

/** Defines a sample module, which does nothing yet but need another of the demo app's: the calendar. */
export class RemindersModule implements IModule {
    readonly name = "reminders";
    readonly dependencies = [CalendarModule];
}
