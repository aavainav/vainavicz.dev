import React from "react";
import { useObservableValue, useService } from "@common/react";

import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

/** Says that the shell is ready, and how many apps have loaded, once one has. */
function toStatus(count: number): string {
    if (count === 0) {
        return "Shell ready.";
    }

    return `Shell ready. ${count} ${count === 1 ? "app" : "apps"} loaded.`;
}

/** How far the site has loaded: the shell, which is ready once this shows, then the apps, counted as they register. A screen reader reads it out as it changes. */
export const StatusLine = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);

    return <span id="workbench-status" role="status">{toStatus(apps.length)}</span>;
};
