import React from "react";
import { Link } from "react-router";

import { statusWords, toSeconds, toToneClass, IAppModule } from "../models/module";

/** Defines the properties of a module's page. */
export interface IModulePageProps {
    /** The module it is about. */
    readonly module: IAppModule;
    /** Every module of the app's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;
}

/** What became of a module that failed, and whether the rest of the app went on without it. */
function toFailure(modules: ReadonlyArray<IAppModule>, { arrivedAt, dependencies, dependents, error }: IAppModule): string {
    const step = error ? ` in ${error.step}` : "";
    const failure = arrivedAt === undefined ? `It failed${step}.` : `It arrived ${toSeconds(arrivedAt)} after the page started, then failed${step}.`;

    // one that failed because a module it needs did isn't the only one that failed
    const isAlone = dependents.length === 0 && !modules.some(({ name, status }) => status === "failed" && dependencies?.includes(name));
    return isAlone ? `${failure} Everything else carried on.` : failure;
}

/** Where a module is, and when it arrived, if it has a time. */
function toSummary(modules: ReadonlyArray<IAppModule>, module: IAppModule): string {
    const { arrivedAt, dependencies, status } = module;
    if (status === "failed") {
        return toFailure(modules, module);
    }

    if (status === "loaded") {
        return arrivedAt === undefined ? "Loaded with the page, or with a module that needs it." : `Loaded ${toSeconds(arrivedAt)} after the page started.`;
    }

    // what it needs is known once it arrives, though it may wait for those to load
    if (dependencies === undefined) {
        return "It hasn't arrived yet.";
    }

    return arrivedAt === undefined ? "It has arrived, and is still loading." : `It arrived ${toSeconds(arrivedAt)} after the page started, and is still loading.`;
}

/** A module's page: its status, its name, and when it loaded or what became of it, with the way back to every module. */
export const ModulePage = ({ module, modules }: IModulePageProps): React.JSX.Element => (
    <div id="devtools-module" className={`devtools-module-page devtools-module-page--${module.status} ${toToneClass(module)}`}>
        <div className="devtools-module-page__top">
            <Link id="devtools-module__back" className="devtools-module-page__back" to="/devtools">
                <span aria-hidden="true">← </span>All modules
            </Link>
            <span id="devtools-module__status" className="devtools-module-page__status">{statusWords[module.status]}</span>
        </div>
        <div className="devtools-module-page__heading">
            <span className="devtools-module-page__star" aria-hidden="true" />
            <h1 className="devtools-module-page__name">{module.name}</h1>
        </div>
        <p id="devtools-module__summary" className="devtools-module-page__summary">{toSummary(modules, module)}</p>
    </div>
);
