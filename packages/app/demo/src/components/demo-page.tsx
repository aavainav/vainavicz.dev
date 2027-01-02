import React from "react";
import { AppDescription, AppFact, AppFacts, AppModules, AppSample } from "@app/workbench";

import { sample } from "../sample";

/** The demo app's page: what the app is, the facts about it, and the code of one of its sample modules. */
export const DemoPage = (): React.JSX.Element => (
    <>
        <AppDescription>A small app that shows how the site puts one together. Its notes, calendar and reminders are samples: each says what it is called and what it needs, and does nothing else yet.</AppDescription>
        <AppFacts>
            <AppFact name="Built with">React, TypeScript and @shrub/core</AppFact>
            <AppFact name="Source" link="https://github.com/aavainav/vainavicz.dev/tree/main/packages/app/demo">packages/app/demo</AppFact>
            <AppFact name="Modules"><AppModules app="demo" /></AppFact>
        </AppFacts>
        <AppSample code={sample} file="packages/app/demo/src/modules/reminders.ts" />
    </>
);
