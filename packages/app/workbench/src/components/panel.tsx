import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IPanelService, IServiceCatalogService } from "../services";
import ServicesTable from "./services-table";

/** A tab's classes: drawn as the editor's open tab while it is open. */
function toTabClass(isOpen: boolean): string {
    return isOpen ? "panel__tab panel__tab--open" : "panel__tab";
}

/** The panel along the bottom of the shell, over the status bar, which opens it: a strip of tabs, for now Services with how many services there are, and × to close it; under it, what the open tab shows. Hidden while closed. */
export default function Panel(): React.JSX.Element {
    const catalog = useService<IServiceCatalogService>(IServiceCatalogService);
    const panelService = useService<IPanelService>(IPanelService);
    const [tab, setTab] = useState(() => panelService.tab);
    const count = catalog.getEntries()?.length;

    useEffect(() => {
        const listener = panelService.onChanged(setTab);
        return () => listener.remove();
    }, [panelService]);

    return (
        <section id="workbench-panel" className="panel" aria-label="Panel" hidden={tab === undefined}>
            <div className="panel__strip">
                <div className="panel__tabs" role="tablist">
                    <button id="workbench-panel__tab-services" type="button" role="tab" className={toTabClass(tab === "services")} aria-controls="workbench-panel__services" aria-selected={tab === "services"} onClick={() => panelService.open("services")}>
                        Services{count !== undefined && <span className="panel__count">{count}</span>}
                    </button>
                </div>
                <div className="panel__end">
                    <button id="workbench-panel__close" type="button" className="panel__close" aria-label="Close the panel" onClick={() => panelService.close()}>×</button>
                </div>
            </div>
            {tab === "services" && <div id="workbench-panel__services" className="panel__body" role="tabpanel" aria-labelledby="workbench-panel__tab-services"><ServicesTable /></div>}
        </section>
    );
}
