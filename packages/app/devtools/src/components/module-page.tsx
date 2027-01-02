import React from "react";
import { Link } from "react-router";

import { needsFailed, statusWords, toSeconds, toToneClass, IAppModule } from "../models/module";

import { ErrorPanel } from "./error-panel";
import { LoadSteps } from "./load-steps";

/** Defines the properties of a module's page. */
export interface IModulePageProps {
    /** The module it is about. */
    readonly module: IAppModule;
    /** Every module of the site's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;

    /** Called with a module's name as the pointer or the focus reaches a link to it, and with nothing as it leaves. */
    onPoint: (name: string | undefined) => void;
}

/** Defines the modules on one side of the page's own: those it needs, or those that need it. */
interface IModuleRelation {
    /** What ends its element's id. */
    readonly id: string;
    /** The modules, in the order listed. */
    readonly links: ReadonlyArray<IAppModule>;
    /** What is said when there are none. */
    readonly note: string;
    /** What it is called. */
    readonly title: string;
}

/** What became of a module that failed, and whether the rest of the site went on without it. */
function toFailure(modules: ReadonlyArray<IAppModule>, module: IAppModule): string {
    const { arrivedAt, dependents, error } = module;
    const step = error ? ` in ${error.step}` : "";
    const failure = arrivedAt === undefined ? `It failed${step}.` : `It arrived ${toSeconds(arrivedAt)} after the page started, then failed${step}.`;

    // one that failed because a module it needs did isn't the only one that failed
    const isAlone = dependents.length === 0 && !needsFailed(modules, module);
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

/** What a module needs, and what needs it, only those that list one another and not those between. */
function toRelations(modules: ReadonlyArray<IAppModule>, { dependencies, dependents, status }: IAppModule): ReadonlyArray<IModuleRelation> {
    const toLinks = (names: ReadonlyArray<string>): ReadonlyArray<IAppModule> => names.flatMap(name => modules.find(module => module.name === name) ?? []);
    const unknown = status === "failed" ? "Not known, as its import failed." : "Not known until it arrives.";
    return [
        { id: "needs", links: toLinks(dependencies ?? []), note: dependencies === undefined ? unknown : "No other module.", title: "Needs" },
        { id: "needed-by", links: toLinks(dependents), note: "No other module.", title: "Needed by" }
    ];
}

/** A module's page: its status, its name, when it loaded or what went wrong with it, links to the modules it needs and those that need it, and the steps it loaded in, with the way back to every module. */
export const ModulePage = ({ module, modules, onPoint }: IModulePageProps): React.JSX.Element => (
    <div id="devtools-module" className={`devtools-module-page devtools-module-page--${module.status} ${toToneClass(module)}`}>
        <div className="devtools-module-page__top">
            <Link id="devtools-module__back" className="devtools-module-page__back" preventScrollReset to="/devtools">
                <span aria-hidden="true">← </span>All modules
            </Link>
            <span id="devtools-module__status" className="devtools-module-page__status">{statusWords[module.status]}</span>
        </div>
        <div className="devtools-module-page__heading">
            <span className="devtools-module-page__star" aria-hidden="true" />
            <h1 className="devtools-module-page__name">{module.name}</h1>
        </div>
        <p id="devtools-module__summary" className="devtools-module-page__summary">{toSummary(modules, module)}</p>
        {module.error && <ErrorPanel error={module.error} isOpen module={module} modules={modules} onPoint={onPoint} />}
        <div className="devtools-module-page__relations">
            {toRelations(modules, module).map(({ id, links, note, title }) => (
                <section key={id} id={`devtools-module__${id}`}>
                    <h2 className="devtools-module-page__title">{title}</h2>
                    {links.length > 0 ? (
                        <ul className="devtools-module-page__links">
                            {links.map(link => (
                                <li key={link.name}>
                                    <Link
                                        className={`devtools-module-page__link ${toToneClass(link)}`}
                                        preventScrollReset
                                        to={`/devtools/${link.name}`}
                                        onBlur={() => onPoint(undefined)}
                                        onFocus={() => onPoint(link.name)}
                                        onPointerEnter={() => onPoint(link.name)}
                                        onPointerLeave={() => onPoint(undefined)}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="devtools-module-page__note">{note}</p>
                    )}
                </section>
            ))}
        </div>
        <section id="devtools-module__steps" className="devtools-module-page__steps">
            <h2 className="devtools-module-page__title">Load steps</h2>
            <LoadSteps module={module} />
        </section>
    </div>
);
