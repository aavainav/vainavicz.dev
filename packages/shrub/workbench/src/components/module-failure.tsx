import React from "react";
import { useService } from "@common/react";

import { INavigationService } from "../services/navigation";

/** What a module's page shows in place of the rest when the module didn't load: that the site carries on without it, and a button to try again. */
export const ModuleFailure = (): React.JSX.Element => {
    const navigationService = useService<INavigationService>(INavigationService);

    return (
        <div id="workbench-module__failure" className="module-failure">
            <p className="module-failure__title">This module didn't load.</p>
            <p className="module-failure__text">Everything else still works.</p>
            <button id="workbench-module__retry" type="button" className="button" onClick={() => navigationService.reload()}>Try again</button>
        </div>
    );
};
