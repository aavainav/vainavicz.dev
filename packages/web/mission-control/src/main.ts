import { AdminBootstrapper } from "@app/admin";
import { DashboardBootstrapper } from "@app/dashboard";
import { SearchBootstrapper } from "@app/search";
import { SupportBootstrapper } from "@app/support";
import { IModuleBootstrapper, WorkbenchBootstrapper } from "@app/workbench";
import { LaunchpadBootstrapper } from "@forms/launchpad";

const bootstrappers: IModuleBootstrapper[] = [
    AdminBootstrapper,
    DashboardBootstrapper,
    LaunchpadBootstrapper,
    SearchBootstrapper,
    SupportBootstrapper
];

WorkbenchBootstrapper.start({ bootstrappers, settings: {} });