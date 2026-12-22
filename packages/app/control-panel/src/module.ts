import { IModule, IServiceRegistration } from "@shrub/core";

import { ControlPanelService, IControlPanelService } from "./services";

/** Defines the control panel's module: the switches every bootstrapper asks, loaded before anything else. */
export class ControlPanelModule implements IModule {
    readonly name = "control-panel";

    configureServices(registration: IServiceRegistration): void {
        // the workbench's bootstrapper loads this module on its own first, then hands the instance it made to the workbench's load
        registration.tryRegister<IControlPanelService, ControlPanelService>(IControlPanelService, ControlPanelService);
    }
}
