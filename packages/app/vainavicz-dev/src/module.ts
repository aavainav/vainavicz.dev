import { IModule, IModuleConfigurator } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@app/workbench";

import { VainaviczDevPage } from "./components/vainavicz-dev-page";

/** Defines vainavicz.dev's module: this site, as one of the apps it shows. */
export class VainaviczDevModule implements IModule {
    readonly name = "vainavicz-dev";
    readonly dependencies = [WorkbenchModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerApp({ id: this.name, page: VainaviczDevPage, title: "vainavicz.dev" });
    }
}
