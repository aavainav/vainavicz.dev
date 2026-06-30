import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration } from "@support/workbench";
import General from "./components";
import { IGeneralService, GeneralService } from "./services";

export class GeneralModule implements IModule {
    readonly name = "general";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IGeneralService, GeneralService>(IGeneralService, GeneralService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab(
            "general-tab",
            {
                tab: {
                    name: "general",
                    title: "General",
                    // TODO: Default this in the nav tab service.
                    disabled: false,
                },
                pane: {
                    title: "General",
                    subtitle: "Use this tab for general Ethos related support.",
                    content: new General({ title: "", subtitle: ""})
                }
        });
    }
}