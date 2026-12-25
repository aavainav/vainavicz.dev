import React, { useEffect, useState } from "react";
import { IModuleEntry, IModuleStatusService } from "@common/module-loader";
import { useService } from "@common/react";

import { IPanelService, IStatusService } from "../services";

/** Defines what the signal says about the site's modules. */
interface ISignal {
    /** Whether a module has failed, which shows the signal in the error colour. */
    readonly isFailed: boolean;
    /** The mark before its words, for the eye only. */
    readonly mark: string;
    /** What it says. */
    readonly text: string;
}

/** The signal for the modules as the loader records them: how many failed, if any have; else that they are loading, while any is; else that every one loaded. */
function toSignal(modules: ReadonlyArray<IModuleEntry>): ISignal {
    const failed = modules.filter(module => module.status === "failed").length;
    if (failed > 0) {
        return { isFailed: true, mark: "✕", text: failed === 1 ? "1 module failed" : `${failed} modules failed` };
    }

    return modules.some(module => module.status === "loading")
        ? { isFailed: false, mark: "◌", text: "Loading modules" }
        : { isFailed: false, mark: "●", text: "All modules loaded" };
}

/** The status bar along the bottom of the shell: the modules' signal, what the open page says about itself, a toggle for each of the panel's tabs (Services, Events, then Modules), and the copyright. */
export const StatusBar = (): React.JSX.Element => {
    const moduleStatusService = useService<IModuleStatusService>(IModuleStatusService);
    const panelService = useService<IPanelService>(IPanelService);
    const statusService = useService<IStatusService>(IStatusService);
    const [entries, setEntries] = useState(() => statusService.entries);
    const [modules, setModules] = useState(() => moduleStatusService.entries);
    const [tab, setTab] = useState(() => panelService.tab);
    const signal = toSignal(modules);

    useEffect(() => {
        // the event carries the one module that changed, so read them all again
        const listener = moduleStatusService.onChanged(() => setModules(moduleStatusService.entries));
        // a module can load or fail between the first draw and now: catch up with it
        setModules(moduleStatusService.entries);
        return () => listener.remove();
    }, [moduleStatusService]);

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
        <footer id="devtools-status" className="status-bar">
            <span className="status-bar__entries">
                <span className={signal.isFailed ? "status-bar__signal status-bar__signal--failed" : "status-bar__signal"}><span aria-hidden="true">{signal.mark}</span> {signal.text}</span>
                {entries.map((entry, index) => <span key={index} className="status-bar__entry">{entry}</span>)}
            </span>
            <span className="status-bar__end">
                <button id="devtools-status__services" type="button" className="status-bar__toggle" aria-controls="devtools-panel" aria-expanded={tab === "services"} onClick={() => panelService.toggle("services")}>
                    <span aria-hidden="true">{tab === "services" ? "▾" : "▴"}</span> Services
                </button>
                <button id="devtools-status__events" type="button" className="status-bar__toggle" aria-controls="devtools-panel" aria-expanded={tab === "events"} onClick={() => panelService.toggle("events")}>
                    <span aria-hidden="true">{tab === "events" ? "▾" : "▴"}</span> Events
                </button>
                <button id="devtools-status__modules" type="button" className="status-bar__toggle" aria-controls="devtools-panel" aria-expanded={tab === "modules"} onClick={() => panelService.toggle("modules")}>
                    <span aria-hidden="true">{tab === "modules" ? "▾" : "▴"}</span> Modules
                </button>
                <span className="status-bar__copyright">© {new Date().getFullYear()} Adam</span>
            </span>
        </footer>
    );
};
