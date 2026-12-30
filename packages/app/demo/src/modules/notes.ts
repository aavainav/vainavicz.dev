import { IModule } from "@shrub/core";

/** Defines a sample module, which does nothing yet but be one of the demo app's. */
export class NotesModule implements IModule {
    readonly name = "notes";
}
