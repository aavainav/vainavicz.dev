import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IServiceCatalogService, ServicesView } from "../services";
import ServicesGraph from "./services-graph";
import ServicesTable from "./services-table";

/** Defines the Services tab's props. */
export interface IServicesTabProps {
    /** How the tab shows the services. */
    readonly view: ServicesView;
}

/** How often the tab reads the catalog again while it is drawn, in milliseconds: shrub raises nothing when it creates a service. */
const interval = 1000;

/** The panel's Services tab: the services registered with shrub, as a table or a graph, read again each second while drawn, so a service created as the visitor goes about the site is marked created; or, if the catalog can't be read, a line saying so. */
export default function ServicesTab({ view }: IServicesTabProps): React.JSX.Element {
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
        <>
            {view === "table" && <ServicesTable entries={entries} />}
            {view === "graph" && <ServicesGraph entries={entries} />}
        </>
    );
}
