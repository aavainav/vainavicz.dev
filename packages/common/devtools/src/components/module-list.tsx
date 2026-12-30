import React from "react";

import { IAppModule } from "../models/module";

/** Defines the properties of the module list. */
export interface IModuleListProps {
    /** Every module of the app's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;
    /** The module the others plug into. */
    readonly shell: IAppModule;
}

/** A time since the page started, in seconds. */
function toSeconds(time: number): string {
    return `${(time / 1000).toFixed(2)} s`;
}

/** How many of the modules have loaded, when the last of those arrived, if any has a time, and how many are still to come. */
function toSummary(modules: ReadonlyArray<IAppModule>): string {
    const loaded = modules.filter(({ status }) => status === "loaded");
    const loading = modules.filter(({ status }) => status === "loading").length;
    const times = loaded.flatMap(({ arrivedAt }) => arrivedAt ?? []);

    const count = loaded.length === modules.length ? `All ${modules.length}` : `${loaded.length} of ${modules.length}`;
    const last = times.length > 0 ? `, the last ${toSeconds(Math.max(...times))} after the page started` : "";
    const rest = loading > 0 ? ` ${loading} ${loading === 1 ? "module" : "modules"} still to come.` : "";
    return `${count} modules loaded${last}.${rest}`;
}

/** The main page: whose modules these are, and how many of them have loaded. */
export const ModuleList = ({ modules, shell }: IModuleListProps): React.JSX.Element => (
    <div id="devtools-list" className="devtools-module-list">
        <h1 className="devtools-module-list__title">Modules for <em>{shell.name}</em></h1>
        <p id="devtools-list__summary" className="devtools-module-list__summary">{toSummary(modules)}</p>
    </div>
);
