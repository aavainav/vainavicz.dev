import React from "react";
import { Link } from "react-router";

import { statusWords, toToneClass, IAppModule } from "../models/module";

import { ErrorPanel } from "./error-panel";

/** Defines the properties of the module list. */
export interface IModuleListProps {
    /** Every module of the app's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;
    /** The name of the module the pointer or the focus is on, wherever on the page that is. */
    readonly pointed?: string;
    /** The module the others plug into. */
    readonly shell: IAppModule;

    /** Called with a module's name as the pointer or the focus reaches its row, and with nothing as it leaves. */
    onPoint: (name: string | undefined) => void;
}

/** Defines some of the modules, listed together. */
interface IModuleGroup {
    /** What is said under its title. */
    readonly note: string;
    /** The modules in it. */
    readonly rows: ReadonlyArray<IAppModule>;
    /** What it is called. */
    readonly title: string;
    /** The theme's classes for its title's colour. */
    readonly toneClass: string;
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

/** The modules that failed of themselves, and not because one they need did. */
function toCauses(modules: ReadonlyArray<IAppModule>): ReadonlyArray<IAppModule> {
    const failed = modules.filter(({ status }) => status === "failed");
    return failed.filter(({ dependencies }) => !failed.some(({ name }) => dependencies?.includes(name)));
}

/** What plugs into a module, then what plugs into each of those, and so on; nothing for one that nothing plugs into. */
function toGroups(modules: ReadonlyArray<IAppModule>, host: IAppModule): ReadonlyArray<IModuleGroup> {
    const rows = modules.filter(module => module.host === host.name && !module.isRoot);
    if (rows.length === 0) {
        return [];
    }

    const note = rows.length === 1 ? "One module plugs into it." : `${rows.length} modules plug into it.`;
    return [{ note, rows, title: host.name, toneClass: toToneClass(host) }, ...rows.flatMap(row => toGroups(modules, row))];
}

/** What the shell needs, itself or through another; nothing for a shell that needs no module. */
function toRoots(modules: ReadonlyArray<IAppModule>, shell: IAppModule): ReadonlyArray<IModuleGroup> {
    const rows = modules.filter(({ isRoot }) => isRoot);
    return rows.length > 0 ? [{ note: `What ${shell.name} itself needs.`, rows, title: "Roots", toneClass: "devtools--tone-root" }] : [];
}

/** The main page: how many of the app's modules have loaded, and what went wrong with any that failed, then every one but the shell, each a link to its page, grouped by what they plug into, with the shell's roots last. */
export const ModuleList = ({ modules, pointed, shell, onPoint }: IModuleListProps): React.JSX.Element => (
    <div id="devtools-list" className="devtools-module-list">
        <h1 className="devtools-module-list__title">Modules for <em>{shell.name}</em></h1>
        <p id="devtools-list__summary" className="devtools-module-list__summary">{toSummary(modules)}</p>
        {toCauses(modules).map(module => module.error && <ErrorPanel key={module.name} error={module.error} module={module} modules={modules} onPoint={onPoint} />)}
        {/* hidden from a screen reader, which hears each row as one link */}
        <div className="devtools-module-list__headings" aria-hidden="true">
            <span>Plugs into</span>
            <div className="devtools-module-list__columns">
                <span className="devtools-module-list__heading">Module</span>
                <span>Arrived</span>
            </div>
        </div>
        {[...toGroups(modules, shell), ...toRoots(modules, shell)].map(({ note, rows, title, toneClass }, index) => (
            <section key={index} className="devtools-module-list__group">
                <div>
                    <h2 className={`devtools-module-list__host ${toneClass}`}>{title}</h2>
                    <p className="devtools-module-list__note">{note}</p>
                </div>
                <ul className="devtools-module-list__rows">
                    {rows.map(module => (
                        <li key={module.name}>
                            <Link
                                id={`devtools-list__module-${module.name}`}
                                className={`devtools-module-list__row devtools-module-list__row--${module.status}${module.name === pointed ? " devtools-module-list__row--pointed" : ""} ${toToneClass(module)}`}
                                to={`/devtools/${module.name}`}
                                onBlur={() => onPoint(undefined)}
                                onFocus={() => onPoint(module.name)}
                                onPointerEnter={() => onPoint(module.name)}
                                onPointerLeave={() => onPoint(undefined)}
                            >
                                <span className="devtools-module-list__star" aria-hidden="true" />
                                <span className="devtools-module-list__name">{module.name}</span>{" "}
                                <span className="devtools-module-list__time">{module.arrivedAt === undefined ? "–" : `+${toSeconds(module.arrivedAt)}`}</span>{" "}
                                {module.status === "loaded" ? (
                                    <span className="devtools-module-list__arrow" aria-hidden="true">→</span>
                                ) : (
                                    <span className="devtools-module-list__status">{statusWords[module.status]}</span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        ))}
    </div>
);
