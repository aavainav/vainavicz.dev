import React from "react";
import { useObservableValue, useService } from "@common/react";

import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

import { ModuleDot } from "./module-dot";

/** Defines the app modules' props. */
export interface IAppModulesProps {
    /** The id of the app whose modules they are. */
    readonly app: string;
}

/** The modules an app needs, by name, each beside its dot. The site reads them, so an app never lists its own. */
export const AppModules = ({ app }: IAppModulesProps): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const modules = apps.find(({ id }) => id === app)?.modules ?? [];

    return (
        <ul id="workbench-app__modules" className="app-modules">
            {modules.map(({ name, tone }) => <li key={name} className="app-modules__module"><ModuleDot tone={tone} />{name}</li>)}
        </ul>
    );
};
