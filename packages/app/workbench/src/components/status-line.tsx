import React from "react";
import { useObservableValue, useService } from "@common/react";

import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";
import { IDrawingPickerService } from "../services/drawing-picker";

/** Says that the shell is ready, and how many apps have loaded, once one has; or that the drawing didn't load. */
function toStatus(count: number, hasFailed: boolean): string {
    if (hasFailed) {
        return "The drawing didn’t load. Reload the page to try again.";
    }

    if (count === 0) {
        return "Shell ready.";
    }

    return `Shell ready. ${count} ${count === 1 ? "app" : "apps"} loaded.`;
}

/** How far the site has loaded: the shell, which is ready once this shows, then the apps, counted as they register. If the drawing doesn't load, it says that instead. A screen reader reads it out as it changes. */
export const StatusLine = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const drawingPickerService = useService<IDrawingPickerService>(IDrawingPickerService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const hasFailed = useObservableValue<boolean>(drawingPickerService.hasFailed);

    return <span id="workbench-status" role="status">{toStatus(apps.length, hasFailed)}</span>;
};
