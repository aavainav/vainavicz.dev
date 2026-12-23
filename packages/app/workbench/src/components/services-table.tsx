import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IServiceCatalogService } from "../services";

/** How often the table reads the catalog again while it is drawn, in milliseconds: shrub raises nothing when it makes a service. */
const interval = 1000;

/** A row's classes: muted for a service shrub hasn't made yet. */
function toRowClass(isMade: boolean): string {
    return isMade ? "panel__row" : "panel__row panel__row--unmade";
}

/** The panel's Services tab: each service registered with shrub, in the order registered (module by module), with how long it lives, the services its constructor takes, and whether it has been made yet. It reads the catalog again each second while drawn, so a service made as the visitor goes about the site is marked made. */
export default function ServicesTable(): React.JSX.Element {
    const catalog = useService<IServiceCatalogService>(IServiceCatalogService);
    const [entries, setEntries] = useState(() => catalog.getEntries());

    useEffect(() => {
        const timer = window.setInterval(() => setEntries(catalog.getEntries()), interval);
        return () => window.clearInterval(timer);
    }, [catalog]);

    if (entries === undefined) {
        return <p id="workbench-panel__unread" className="panel__hint">The services can't be read: @shrub/core keeps them in a way this panel doesn't know.</p>;
    }

    return (
        <table className="panel__table">
            <thead>
                <tr>
                    <th className="panel__heading" scope="col">Service</th>
                    <th className="panel__heading" scope="col">Lifetime</th>
                    <th className="panel__heading" scope="col">Depends on</th>
                    <th className="panel__heading" scope="col">Made</th>
                </tr>
            </thead>
            <tbody>
                {entries.map(entry => (
                    <tr key={entry.key} className={toRowClass(entry.isMade)}>
                        <td className="panel__cell">{entry.key}</td>
                        <td className="panel__cell panel__cell--muted">{entry.lifetime}</td>
                        <td className="panel__cell panel__cell--dependencies">{entry.dependencies.length === 0 ? "—" : entry.dependencies.join(", ")}</td>
                        <td className="panel__cell"><span aria-hidden="true">{entry.isMade ? "●" : "○"}</span> {entry.isMade ? "made" : "not yet"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
