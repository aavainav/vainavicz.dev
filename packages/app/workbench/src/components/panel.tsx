import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IEventService, IPanelService, IServiceCatalogService } from "../services";
import { EventsLog } from "./events-log";
import { ServicesTab } from "./services-tab";

/** One of the switch's views: filled while it is the one on show, as the theme's switch shows its setting. */
function toOptionClass(isOn: boolean): string {
    return isOn ? "panel__option panel__option--on" : "panel__option";
}

/** A tab's classes: drawn as the editor's open tab while it is open. */
function toTabClass(isOpen: boolean): string {
    return isOpen ? "panel__tab panel__tab--open" : "panel__tab";
}

/** The panel along the bottom of the shell, over the status bar, which opens it: a strip of tabs, Services with how many services there are and Events with how many events are logged; at its end the open tab's tools (the Services tab's switch between its table and its graph, and the graph's legend) and × to close it; under it, what the open tab shows. Hidden while closed. */
export const Panel = (): React.JSX.Element => {
    const catalog = useService<IServiceCatalogService>(IServiceCatalogService);
    const eventService = useService<IEventService>(IEventService);
    const panelService = useService<IPanelService>(IPanelService);
    const [entries, setEntries] = useState(() => eventService.entries);
    const [tab, setTab] = useState(() => panelService.tab);
    const [view, setView] = useState(() => panelService.view);
    const count = catalog.getEntries()?.length;

    useEffect(() => {
        const listener = eventService.onLogged(() => setEntries(eventService.entries));
        // an event can be logged between the first draw and now: catch up with it
        setEntries(eventService.entries);
        return () => listener.remove();
    }, [eventService]);

    useEffect(() => {
        const tabListener = panelService.onChanged(setTab);
        const viewListener = panelService.onViewChanged(setView);
        // the tab or the view can change between the first draw and now: catch up with them
        setTab(panelService.tab);
        setView(panelService.view);
        return () => {
            tabListener.remove();
            viewListener.remove();
        };
    }, [panelService]);

    return (
        <section id="workbench-panel" className="panel" aria-label="Panel" hidden={tab === undefined}>
            <div className="panel__strip">
                <div className="panel__tabs" role="tablist">
                    <button id="workbench-panel__tab-services" type="button" role="tab" className={toTabClass(tab === "services")} aria-controls="workbench-panel__services" aria-selected={tab === "services"} onClick={() => panelService.open("services")}>
                        Services{count !== undefined && <span className="panel__count">{count}</span>}
                    </button>
                    <button id="workbench-panel__tab-events" type="button" role="tab" className={toTabClass(tab === "events")} aria-controls="workbench-panel__events" aria-selected={tab === "events"} onClick={() => panelService.open("events")}>
                        Events<span className="panel__count">{entries.length}</span>
                    </button>
                </div>
                <div className="panel__end">
                    {tab === "services" && (
                        <div className="panel__tools">
                            {view === "graph" && <span className="panel__legend" aria-hidden="true"><span className="panel__mark">●</span> created · ○ not created</span>}
                            <div className="panel__switch" role="group" aria-label="Show the services as">
                                <button id="workbench-panel__view-table" type="button" className={toOptionClass(view === "table")} aria-pressed={view === "table"} onClick={() => panelService.setView("table")}>Table</button>
                                <button id="workbench-panel__view-graph" type="button" className={toOptionClass(view === "graph")} aria-pressed={view === "graph"} onClick={() => panelService.setView("graph")}>Graph</button>
                            </div>
                        </div>
                    )}
                    <button id="workbench-panel__close" type="button" className="panel__close" aria-label="Close the panel" onClick={() => panelService.close()}>×</button>
                </div>
            </div>
            {tab === "services" && <div id="workbench-panel__services" className="panel__body" role="tabpanel" aria-labelledby="workbench-panel__tab-services"><ServicesTab view={view} /></div>}
            {tab === "events" && <div id="workbench-panel__events" className="panel__body" role="tabpanel" aria-labelledby="workbench-panel__tab-events"><EventsLog entries={entries} /></div>}
        </section>
    );
};
