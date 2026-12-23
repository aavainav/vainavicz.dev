import React from "react";

import { ICatalogEntry } from "../services";

/** Defines the table's props. */
export interface IServicesTableProps {
    /** The services to list, as the catalog lists them. */
    readonly entries: ReadonlyArray<ICatalogEntry>;
}

/** A row's classes: muted for a service shrub hasn't created. */
function toRowClass(isCreated: boolean): string {
    return isCreated ? "panel__row" : "panel__row panel__row--uncreated";
}

/** The panel's Services tab as a table: each service registered with shrub, in the order registered (module by module), with how long it lives, the services its constructor takes, and whether it has been created; a created service's ● in the purple. */
export default function ServicesTable({ entries }: IServicesTableProps): React.JSX.Element {
    return (
        <table className="panel__table">
            <thead>
                <tr>
                    <th className="panel__heading" scope="col">Service</th>
                    <th className="panel__heading" scope="col">Lifetime</th>
                    <th className="panel__heading" scope="col">Depends on</th>
                    <th className="panel__heading" scope="col">Created</th>
                </tr>
            </thead>
            <tbody>
                {entries.map(entry => (
                    <tr key={entry.key} className={toRowClass(entry.isCreated)}>
                        <td className="panel__cell">{entry.key}</td>
                        <td className="panel__cell panel__cell--muted">{entry.lifetime}</td>
                        <td className="panel__cell panel__cell--dependencies">{entry.dependencies.length === 0 ? "—" : entry.dependencies.join(", ")}</td>
                        <td className="panel__cell"><span className={entry.isCreated ? "panel__mark" : undefined} aria-hidden="true">{entry.isCreated ? "●" : "○"}</span> {entry.isCreated ? "created" : "not created"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
