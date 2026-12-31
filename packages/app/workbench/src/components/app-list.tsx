import React from "react";
import { useObservableValue, useService } from "@common/react";

import { IAppModule, ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

import { ModuleDot } from "./module-dot";

/** Defines the props of the list of apps. */
export interface IAppListProps {
    /** Given the list's element, for whatever has to keep clear of it. */
    readonly ref?: React.Ref<HTMLUListElement>;
}

/** Names an app's modules, for whoever can't see its dots. */
function toModuleNames(modules: ReadonlyArray<IAppModule>): string {
    return `Modules: ${modules.map(({ name }) => name).join(", ")}`;
}

/** The site's apps, each added as it registers: a button that chooses it, with its name over a dot for every module it needs. */
export const AppList = ({ ref }: IAppListProps): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const chosen = useObservableValue<string | undefined>(appService.chosen);

    return (
        <ul ref={ref} id="workbench-apps" className="app-list" aria-label="Apps">
            {apps.map(({ id, modules, title }) => (
                <li key={id}>
                    <button id={`workbench-apps__${id}`} type="button" className={id === chosen ? "app-list__app app-list__app--chosen" : "app-list__app"} aria-pressed={id === chosen} onClick={() => appService.choose(id)}>
                        <span className="app-list__title">{title}</span>
                        {modules.length > 0 && (
                            <span className="app-list__modules" role="img" aria-label={toModuleNames(modules)}>
                                {modules.map(({ name, tone }) => <ModuleDot key={name} tone={tone} />)}
                            </span>
                        )}
                    </button>
                </li>
            ))}
        </ul>
    );
};
