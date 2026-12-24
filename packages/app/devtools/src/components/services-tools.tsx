import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IServicesViewService } from "../services";

/** One of the switch's views: filled while it is the one on show, as the theme's switch shows its setting. */
function toOptionClass(isOn: boolean): string {
    return isOn ? "panel__option panel__option--on" : "panel__option";
}

/** The Services tab's tools, at the end of the panel's strip while the tab is open: the graph's legend while the graph is on show, and the switch between the table and the graph. */
export const ServicesTools = (): React.JSX.Element => {
    const servicesViewService = useService<IServicesViewService>(IServicesViewService);
    const [view, setView] = useState(() => servicesViewService.view);

    useEffect(() => {
        const listener = servicesViewService.onChanged(setView);
        // the view can change between the first draw and now: catch up with it
        setView(servicesViewService.view);
        return () => listener.remove();
    }, [servicesViewService]);

    return (
        <div className="panel__tools">
            {view === "graph" && <span className="panel__legend" aria-hidden="true"><span className="panel__mark">●</span> created · ○ not created</span>}
            <div className="panel__switch" role="group" aria-label="Show the services as">
                <button id="devtools-panel__view-table" type="button" className={toOptionClass(view === "table")} aria-pressed={view === "table"} onClick={() => servicesViewService.setView("table")}>Table</button>
                <button id="devtools-panel__view-graph" type="button" className={toOptionClass(view === "graph")} aria-pressed={view === "graph"} onClick={() => servicesViewService.setView("graph")}>Graph</button>
            </div>
        </div>
    );
};
