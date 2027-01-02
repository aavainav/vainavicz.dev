import React from "react";
import { AppDescription, AppFact, AppFacts, AppModules, AppSample } from "@app/workbench";

import { sample } from "../sample";

/** vainavicz.dev's page: what the site is, the facts about it, and the code that starts it. */
export const VainaviczDevPage = (): React.JSX.Element => (
    <>
        <AppDescription>This site, loaded into itself. The shell opens first, then this app joins it like any other.</AppDescription>
        <AppFacts>
            <AppFact name="Built with">React, TypeScript and @shrub/core</AppFact>
            <AppFact name="Source" link="https://github.com/aavainav/vainavicz.dev">aavainav/vainavicz.dev</AppFact>
            <AppFact name="Modules"><AppModules app="vainavicz-dev" /></AppFact>
        </AppFacts>
        <AppSample code={sample} file="packages/web/src/main.tsx" />
    </>
);
