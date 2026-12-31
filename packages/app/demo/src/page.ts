import { IAppPage } from "@app/workbench";

/** What the demo app's page shows. The sample is its reminders module, without the comment. */
export const page: IAppPage = {
    description: "A small app that shows how the site puts one together. Its notes, calendar and reminders are samples: each says what it is called and what it needs, and does nothing else yet.",
    facts: [
        { name: "Built with", value: "TypeScript and @shrub/core" },
        { link: "https://github.com/aavainav/vainavicz.dev/tree/main/packages/app/demo", name: "Source", value: "packages/app/demo" }
    ],
    sample: {
        code: `import { IModule } from "@shrub/core";

import { CalendarModule } from "./calendar";

export class RemindersModule implements IModule {
    readonly name = "reminders";
    readonly dependencies = [CalendarModule];
}`,
        file: "packages/app/demo/src/modules/reminders.ts"
    }
};
