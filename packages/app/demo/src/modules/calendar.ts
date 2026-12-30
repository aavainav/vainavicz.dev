import { IModule } from "@shrub/core";

/** Defines a sample module, which does nothing yet but be one of the demo app's. */
export class CalendarModule implements IModule {
    readonly name = "calendar";
}
