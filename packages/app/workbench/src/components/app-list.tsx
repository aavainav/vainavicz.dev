import React from "react";
import { useObservableValue, useService } from "@common/react";

import { IAppService } from "../services/app";

/** The site's apps, by name, each added as it registers. */
export const AppList = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue(appService.apps);

    return (
        <ul id="workbench-apps" className="app-list" aria-label="Apps">
            {apps.map(({ id, title }) => <li key={id} id={`workbench-apps__${id}`} className="app-list__app">{title}</li>)}
        </ul>
    );
};
