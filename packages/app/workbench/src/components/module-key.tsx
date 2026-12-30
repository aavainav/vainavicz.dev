import React from "react";
import { useObservableValue, useService } from "@common/react";

import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

import { ModuleDot } from "./module-dot";

/** The modules the chosen app needs, each its name beside its dot: the key to the drawing on a phone, where the drawing has no room for the names. A wider page hides it. */
export const ModuleKey = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const chosen = useObservableValue<string | undefined>(appService.chosen);
    const modules = apps.find(({ id }) => id === chosen)?.modules ?? [];

    return (
        <ul id="workbench-key" className="module-key" aria-label="Modules in this app">
            {modules.map(({ name, tone }) => <li key={name} className="module-key__module"><ModuleDot tone={tone} />{name}</li>)}
        </ul>
    );
};
