import React, { useEffect, useState } from "react";
import { IControlPanelService } from "@app/control-panel";
import { useService } from "@common/react";

import { IPanelService, IStatusService } from "../services";

/** What the signal says: every module loaded, or, once one is switched off, how many of those that can be switched this page loaded. */
function toSignal(controlPanel: IControlPanelService): string {
    const loaded = controlPanel.names.filter(name => !controlPanel.off.includes(name)).length;
    if (loaded === controlPanel.names.length) {
        return "All modules loaded";
    }

    return `${loaded} ${loaded === 1 ? "module" : "modules"} loaded`;
}

/** The status bar along the bottom of the shell: the site's signal, what the open page says about itself, a toggle for each of the panel's tabs (Services, then Events), and the copyright. */
export default function StatusBar(): React.JSX.Element {
    const controlPanel = useService<IControlPanelService>(IControlPanelService);
    const panelService = useService<IPanelService>(IPanelService);
    const statusService = useService<IStatusService>(IStatusService);
    const [entries, setEntries] = useState(() => statusService.entries);
    const [tab, setTab] = useState(() => panelService.tab);

    useEffect(() => {
        const listener = statusService.onChanged(setEntries);
        // the page comes before the bar, so its effect has set its entries by now: catch up with them
        setEntries(statusService.entries);
        return () => listener.remove();
    }, [statusService]);

    useEffect(() => {
        const listener = panelService.onChanged(setTab);
        // the panel's tab can change between the first draw and now: catch up with it
        setTab(panelService.tab);
        return () => listener.remove();
    }, [panelService]);

    return (
        <footer id="workbench-status" className="status-bar">
            <span className="status-bar__entries">
                <span className="status-bar__signal"><span aria-hidden="true">●</span> {toSignal(controlPanel)}</span>
                {entries.map((entry, index) => <span key={index} className="status-bar__entry">{entry}</span>)}
            </span>
            <span className="status-bar__end">
                <button id="workbench-status__services" type="button" className="status-bar__toggle" aria-controls="workbench-panel" aria-expanded={tab === "services"} onClick={() => panelService.toggle("services")}>
                    <span aria-hidden="true">{tab === "services" ? "▾" : "▴"}</span> Services
                </button>
                <button id="workbench-status__events" type="button" className="status-bar__toggle" aria-controls="workbench-panel" aria-expanded={tab === "events"} onClick={() => panelService.toggle("events")}>
                    <span aria-hidden="true">{tab === "events" ? "▾" : "▴"}</span> Events
                </button>
                <span className="status-bar__copyright">© {new Date().getFullYear()} Adam</span>
            </span>
        </footer>
    );
}
