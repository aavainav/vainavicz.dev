import React, { Fragment } from "react";
import { IModuleEntry, ModuleStatus } from "@common/module-loader";

/** Defines the table's props. */
export interface IModulesTableProps {
    /** The site's modules, as the loader records them, in the order each was first heard of. */
    readonly modules: ReadonlyArray<IModuleEntry>;
}

/** Each status's mark, for the eye alone, as the status bar's signal marks them. */
const marks: Readonly<Record<ModuleStatus, string>> = { failed: "✕", loaded: "●", loading: "◌" };

/** When a module's chunk arrived, in seconds since the page started: `+0.31 s`; `—` for one that came with the page or in another's chunk, or is yet to arrive. */
function toArrival(arrivedAt: number | undefined): string {
    return arrivedAt === undefined ? "—" : `+${(arrivedAt / 1000).toFixed(2)} s`;
}

/** What a module needs, in words: their names, or `—` for none, or before it is put in order. */
function toNeeds(needs: ReadonlyArray<string> | undefined): string {
    return needs === undefined || needs.length === 0 ? "—" : needs.join(", ");
}

/** A row's classes: muted while its module is loading, in the error colour once it has failed. */
function toRowClass(module: IModuleEntry): string {
    return module.status === "loaded" ? "panel__row" : `panel__row panel__row--${module.status}`;
}

/** A module's status in words: `loaded`, `loading`, or `failed in` the step it failed at. */
function toStatus(module: IModuleEntry): string {
    return module.error ? `failed in ${module.error.step}` : module.status;
}

/** The panel's Modules tab: each of the site's modules in the order the loader first heard of it (the main bundle's, then main.tsx's bootstrappers), with its status, the modules it needs and when its chunk arrived; under one that failed, what was thrown, and its stack on request. */
export const ModulesTable = ({ modules }: IModulesTableProps): React.JSX.Element => (
    <table className="panel__table">
        <thead>
            <tr>
                <th className="panel__heading" scope="col">Name</th>
                <th className="panel__heading" scope="col">Status</th>
                <th className="panel__heading" scope="col">Needs</th>
                <th className="panel__heading" scope="col">Arrived</th>
            </tr>
        </thead>
        <tbody>
            {modules.map(module => (
                <Fragment key={module.name}>
                    <tr className={toRowClass(module)}>
                        <td className="panel__cell">{module.name}</td>
                        <td className={module.status === "loaded" ? "panel__cell panel__cell--loaded" : "panel__cell"}><span aria-hidden="true">{marks[module.status]}</span> {toStatus(module)}</td>
                        <td className="panel__cell panel__cell--dependencies">{toNeeds(module.needs)}</td>
                        <td className="panel__cell panel__cell--muted">{toArrival(module.arrivedAt)}</td>
                    </tr>
                    {module.error && (
                        <tr className="panel__row">
                            <td className="panel__cell panel__cell--problem" colSpan={4}>
                                <p className="panel__problem">{module.error.message}</p>
                                {module.error.stack && (
                                    <details className="panel__stack">
                                        <summary className="panel__stack-toggle">Stack</summary>
                                        <pre className="panel__stack-text">{module.error.stack}</pre>
                                    </details>
                                )}
                            </td>
                        </tr>
                    )}
                </Fragment>
            ))}
        </tbody>
    </table>
);
