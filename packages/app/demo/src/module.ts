import { IModule, IModuleConfigurator } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@app/workbench";

import { DemoPage } from "./components/demo-page";
import { CalendarModule } from "./modules/calendar";
import { NotesModule } from "./modules/notes";
import { RemindersModule } from "./modules/reminders";

/** Defines the demo app's module: an app made of sample modules, so the site has more than one to show. */
export class DemoModule implements IModule {
    readonly name = "demo";
    readonly dependencies = [NotesModule, CalendarModule, RemindersModule, WorkbenchModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerApp({ id: this.name, page: DemoPage, title: "Demo app" });
    }
}
