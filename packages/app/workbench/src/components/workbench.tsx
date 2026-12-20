import React from "react";
import { Link, NavLink, Outlet } from "react-router";
import { useService } from "@common/react";

import { IAreaService, IWorkbenchArea } from "../services";
import ThemeToggle from "./theme-toggle";

/** Where an area's explorer entry links: its href, else its route's path, else `/` for an index route. */
function toHref(area: IWorkbenchArea): string {
    return area.menu.href ?? area.menu.route.path ?? "/";
}

/** The workbench: a header, an explorer listing every area, and the editor the current route draws in. */
export default function Workbench(): React.JSX.Element {
    const areas = useService<IAreaService>(IAreaService).getAreas();

    return (
        <div id="workbench" className="workbench">
            <header id="workbench-header" className="workbench__header">
                <Link id="workbench-header__brand" className="workbench__brand" to="/">vainavicz<span className="workbench__brand-tld">.dev</span></Link>
                <ThemeToggle />
            </header>
            <nav id="workbench-explorer" className="workbench__explorer">
                {areas.map(area => (
                    <NavLink key={area.name} id={`workbench-explorer__${area.name}`} className="workbench__explorer-item" end to={toHref(area)}>{area.menu.title}</NavLink>
                ))}
            </nav>
            <main id="workbench-editor" className="workbench__editor">
                <Outlet />
            </main>
        </div>
    );
}
