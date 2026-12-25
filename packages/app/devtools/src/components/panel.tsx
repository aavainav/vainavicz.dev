import React, { useEffect, useState } from "react";
import { IModuleStatusService } from "@common/module-loader";
import { useService } from "@common/react";

import { IEventService, IPanelService, IServiceCatalogService } from "../services";
import { EventsLog } from "./events-log";
import { ModulesTable } from "./modules-table";
import { ServicesTab } from "./services-tab";
import { ServicesTools } from "./services-tools";

/** A tab's classes: drawn as the editor's open tab while it is open. */
function toTabClass(isOpen: boolean): string {
    return isOpen ? "panel__tab panel__tab--open" : "panel__tab";
}

/** The panel along the bottom of the shell, over the status bar, which opens it: a strip of tabs, Services with how many services there are, Events with how many events are logged and Modules with how many modules the loader has recorded; at its end the open tab's tools (the Services tab's) and × to close it; under it, what the open tab shows. Hidden while closed. */
export const Panel = (): React.JSX.Element => {
    const catalog = useService<IServiceCatalogService>(IServiceCatalogService);
    const eventService = useService<IEventService>(IEventService);
    const moduleStatusService = useService<IModuleStatusService>(IModuleStatusService);
    const panelService = useService<IPanelService>(IPanelService);
    const [entries, setEntries] = useState(() => eventService.entries);
    const [modules, setModules] = useState(() => moduleStatusService.entries);
    const [tab, setTab] = useState(() => panelService.tab);
    const count = catalog.getEntries()?.length;

    useEffect(() => {
        const listener = eventService.onLogged(() => setEntries(eventService.entries));
        // an event can be logged between the first draw and now: catch up with it
        setEntries(eventService.entries);
        return () => listener.remove();
    }, [eventService]);

    useEffect(() => {
        // the event carries the one module that changed, so read them all again
        const listener = moduleStatusService.onChanged(() => setModules(moduleStatusService.entries));
        // a module can load or fail between the first draw and now: catch up with it
        setModules(moduleStatusService.entries);
        return () => listener.remove();
    }, [moduleStatusService]);

    useEffect(() => {
        const listener = panelService.onChanged(setTab);
        // the tab can change between the first draw and now: catch up with it
        setTab(panelService.tab);
        return () => listener.remove();
    }, [panelService]);

    return (
        <section id="devtools-panel" className="panel" aria-label="Panel" hidden={tab === undefined}>
            <div className="panel__strip">
                <div className="panel__tabs" role="tablist">
                    <button id="devtools-panel__tab-services" type="button" role="tab" className={toTabClass(tab === "services")} aria-controls="devtools-panel__services" aria-selected={tab === "services"} onClick={() => panelService.open("services")}>
                        Services{count !== undefined && <span className="panel__count">{count}</span>}
                    </button>
                    <button id="devtools-panel__tab-events" type="button" role="tab" className={toTabClass(tab === "events")} aria-controls="devtools-panel__events" aria-selected={tab === "events"} onClick={() => panelService.open("events")}>
                        Events<span className="panel__count">{entries.length}</span>
                    </button>
                    <button id="devtools-panel__tab-modules" type="button" role="tab" className={toTabClass(tab === "modules")} aria-controls="devtools-panel__modules" aria-selected={tab === "modules"} onClick={() => panelService.open("modules")}>
                        Modules<span className="panel__count">{modules.length}</span>
                    </button>
                </div>
                <div className="panel__end">
                    {tab === "services" && <ServicesTools />}
                    <button id="devtools-panel__close" type="button" className="panel__close" aria-label="Close the panel" onClick={() => panelService.close()}>×</button>
                </div>
            </div>
            {tab === "services" && <div id="devtools-panel__services" className="panel__body" role="tabpanel" aria-labelledby="devtools-panel__tab-services"><ServicesTab /></div>}
            {tab === "events" && <div id="devtools-panel__events" className="panel__body" role="tabpanel" aria-labelledby="devtools-panel__tab-events"><EventsLog entries={entries} /></div>}
            {tab === "modules" && <div id="devtools-panel__modules" className="panel__body" role="tabpanel" aria-labelledby="devtools-panel__tab-modules"><ModulesTable modules={modules} /></div>}
        </section>
    );
};
