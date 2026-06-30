import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration } from "@support/workbench";
import SouthCarolina from "./components";
import { ISouthCarolinaService, SouthCarolinaService } from "./services";

export class SouthCarolinaModule implements IModule {
    readonly name = "south-carolina";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISouthCarolinaService, SouthCarolinaService>(ISouthCarolinaService, SouthCarolinaService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab(
            "south-carolina-tab",
            {
                tab: {
                    name: "south-carolina",
                    title: "SC",
                    // TODO: Default this in the nav tab service.
                    disabled: false,
                },
                pane: {
                    title: "South Carolina",
                    subtitle: "Use this tab for South Carolina related support.",
                    content: new SouthCarolina({ title: "", subtitle: ""})
                }
        });
    }
}