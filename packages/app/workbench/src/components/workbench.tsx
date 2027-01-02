import React from "react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";

import { StatusLine } from "./status-line";

/** Where the header's link to Adam's GitHub goes. */
const github = "https://github.com/aavainav";

/** The shell: a header, with the links to the pages that aren't apps, the main area, with the page the address opens, and a footer. Nothing in it waits for a module. */
export const Workbench = (): React.JSX.Element => (
    <div id="workbench" className="workbench">
        <header id="workbench-header" className="workbench__header">
            <Link id="workbench-header__brand" className="workbench__brand" to="/">vainavicz.dev</Link>
            <nav id="workbench-links" className="workbench__links">
                <NavLink id="workbench-links__devtools" className={({ isActive }) => isActive ? "workbench__link workbench__link--current" : "workbench__link"} to="/devtools">Devtools</NavLink>
            </nav>
            <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        </header>
        <main id="workbench-main" className="workbench__main">
            <Outlet />
        </main>
        <footer id="workbench-footer" className="workbench__footer">
            <StatusLine />
            <div className="workbench__credits">
                <span>@shrub/core by Jeremy Vainavicz</span>
                <span>© {new Date().getFullYear()} Adam</span>
            </div>
        </footer>
        {/* a page a link opens starts at its top, and going back returns to where the last one was scrolled */}
        <ScrollRestoration />
    </div>
);
