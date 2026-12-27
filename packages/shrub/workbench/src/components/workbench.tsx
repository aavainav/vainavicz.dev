import React from "react";
import { Link } from "react-router";

/** Where the header's link goes: shrub's repository, its author's. */
const github = "https://github.com/jjvainav/shrub";

/** The shell: a header and a footer, with the page between them, empty until there are modules to list. Nothing in it waits for a module. */
export const Workbench = (): React.JSX.Element => (
    <div id="workbench" className="workbench">
        <header id="workbench-header" className="workbench__header">
            <Link id="workbench-header__brand" className="workbench__brand" to="/">Shrub</Link>
            <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        </header>
        <main id="workbench-main" className="workbench__main" />
        <footer id="workbench-footer" className="workbench__footer">
            <span>@shrub/core by Jeremy Vainavicz · © {new Date().getFullYear()} Adam</span>
        </footer>
    </div>
);
