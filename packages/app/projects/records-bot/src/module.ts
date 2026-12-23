import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration } from "@app/workbench";
import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";

import { IBotActivity, IRecordsBotService, RecordsBotService } from "./services/records-bot";
import { source } from "./source";

/** Defines the records bot, as a project the workspace opens: a demo of a bot posting what happens to a report to a chat channel. */
export class RecordsBotProjectModule implements IModule {
    readonly name = "project-records-bot";
    readonly dependencies = [WorkspaceModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IRecordsBotService, RecordsBotService>(IRecordsBotService, RecordsBotService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        // the bot listens from the moment it is made, so it is made now: it hears a report issued on atom.forms' page too, before its own page opens
        services.get<IRecordsBotService>(IRecordsBotService);

        config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerEvent<IRecordsBotService, IBotActivity>(IRecordsBotService, botService => botService.onChanged, activity => `heard ${activity.tally.heard} · posted ${activity.tally.posted}`);

        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "records-bot/compose-message.ts", source },
            id: "records-bot",
            kind: "demo",
            note: "A bot that posts what happens to a report to a chat channel, from its audit records.",
            order: 5,
            preview: () => import("./components/preview"),
            title: "records-bot"
        });
    }
}
