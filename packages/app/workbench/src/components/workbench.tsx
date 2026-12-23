import React from "react";
import { Link, NavLink, Outlet } from "react-router";
import { useService } from "@common/react";

import { IAreaService } from "../services";
import { Panel } from "./panel";
import { Sky } from "./sky";
import { StatusBar } from "./status-bar";
import { ThemeToggle } from "./theme-toggle";

/** Where the header's link to Adam's GitHub goes. */
const github = "https://github.com/aavainav";

/** The workbench: a header, an explorer with a section for every area, the editor the current route draws in, and the dock under them: the panel over the status bar. */
export default function Workbench(): React.JSX.Element {
    const areas = useService<IAreaService>(IAreaService).getAreas();

    return (
        <div id="workbench" className="workbench">
            <Sky />
            <header id="workbench-header" className="workbench__header">
                <Link id="workbench-header__brand" className="workbench__brand" to="/">vainavicz<span className="workbench__brand-tld">.dev</span></Link>
                <div className="workbench__tools">
                    <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
                    <ThemeToggle />
                </div>
            </header>
            <nav id="workbench-explorer" className="workbench__explorer">
                {areas.map(area => (
                    <section key={area.name} id={`workbench-explorer__${area.name}`} className="workbench__explorer-section">
                        <h2 className="workbench__explorer-title">{area.menu.title}</h2>
                        {area.menu.items.map(item => (
                            <NavLink key={item.href} className="workbench__explorer-item" end to={item.href}>{item.title}</NavLink>
                        ))}
                    </section>
                ))}
            </nav>
            <main id="workbench-editor" className="workbench__editor">
                <Outlet />
            </main>
            <div id="workbench-dock" className="workbench__dock">
                <Panel />
                <StatusBar />
            </div>
        </div>
    );
}
