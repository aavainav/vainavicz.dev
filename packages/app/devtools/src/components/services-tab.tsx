import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IServiceCatalogService, IServicesViewService } from "../services";
import { ServicesGraph } from "./services-graph";
import { ServicesTable } from "./services-table";

/** How often the tab reads the catalog again while it is drawn, in milliseconds: shrub raises nothing when it creates a service. */
const interval = 1000;

/** The panel's Services tab: the services registered with shrub, as a table or a graph as `IServicesViewService` says, read again each second while drawn, so a service created as the visitor goes about the site is marked created; or, if the catalog can't be read, a line saying so. */
export const ServicesTab = (): React.JSX.Element => {
    const catalog = useService<IServiceCatalogService>(IServiceCatalogService);
    const servicesViewService = useService<IServicesViewService>(IServicesViewService);
    const [entries, setEntries] = useState(() => catalog.getEntries());
    const [view, setView] = useState(() => servicesViewService.view);

    useEffect(() => {
        const timer = window.setInterval(() => setEntries(catalog.getEntries()), interval);
        return () => window.clearInterval(timer);
    }, [catalog]);

    useEffect(() => {
        const listener = servicesViewService.onChanged(setView);
        // the view can change between the first draw and now: catch up with it
        setView(servicesViewService.view);
        return () => listener.remove();
    }, [servicesViewService]);

    if (entries === undefined) {
        return <p id="devtools-panel__unread" className="panel__hint">The services can't be read: @shrub/core keeps them in a way this panel doesn't know.</p>;
    }

    return view === "table" ? (
        <ServicesTable entries={entries} />
    ) : (
        <ServicesGraph entries={entries} />
    );
};
