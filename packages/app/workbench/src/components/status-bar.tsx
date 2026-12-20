import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IStatusService } from "../services";

/** The status bar along the bottom of the shell: the site's signal, what the open page says about itself, and the copyright. */
export default function StatusBar(): React.JSX.Element {
    const statusService = useService<IStatusService>(IStatusService);
    const [entries, setEntries] = useState(() => statusService.entries);

    useEffect(() => {
        const listener = statusService.onChanged(setEntries);
        // the page comes before the bar, so its effect has set its entries by now: catch up with them
        setEntries(statusService.entries);
        return () => listener.remove();
    }, [statusService]);

    return (
        <footer id="workbench-status" className="status-bar">
            <span className="status-bar__entries">
                <span className="status-bar__signal"><span aria-hidden="true">●</span> All systems nominal</span>
                {entries.map((entry, index) => <span key={index} className="status-bar__entry">{entry}</span>)}
            </span>
            <span className="status-bar__copyright">© {new Date().getFullYear()} Adam</span>
        </footer>
    );
}
