import React from "react";
import { Link } from "react-router";

import { AppList } from "./app-list";
import { Drawing } from "./drawing";
import { Headline } from "./headline";
import { StatusLine } from "./status-line";

/** Where the header's link to Adam's GitHub goes. */
const github = "https://github.com/aavainav";

/** The shell: a header, the main area, with the list of apps and the headline over the drawing, and a footer. Nothing in it waits for a module: an app joins the list as it registers. */
export const Workbench = (): React.JSX.Element => (
    <div id="workbench" className="workbench">
        <header id="workbench-header" className="workbench__header">
            <Link id="workbench-header__brand" className="workbench__brand" to="/">vainavicz.dev</Link>
            <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        </header>
        <main id="workbench-main" className="workbench__main">
            <Drawing />
            <AppList />
            <Headline />
        </main>
        <footer id="workbench-footer" className="workbench__footer">
            <StatusLine />
            <div className="workbench__credits">
                <span>@shrub/core by Jeremy Vainavicz</span>
                <span>© {new Date().getFullYear()} Adam</span>
            </div>
        </footer>
    </div>
);
