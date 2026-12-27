import React from "react";
import { Link } from "react-router";

/** Where the header's link goes: shrub's repository, its author's. */
const github = "https://github.com/jjvainav/shrub";

/** The shell: a header, the drawing's half beside the half the pages draw in, both empty until there are modules, and a footer. Nothing in it waits for a module. */
export const Workbench = (): React.JSX.Element => (
    <div id="workbench" className="workbench">
        <header id="workbench-header" className="workbench__header">
            <Link id="workbench-header__brand" className="workbench__brand" to="/">
                <svg className="workbench__mark" aria-hidden="true" fill="none" viewBox="0 0 22 22">
                    <path d="M11 4V18M4 11H18M6 6L16 16M16 6L6 16" />
                </svg>
                Shrub
            </Link>
            <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        </header>
        <div id="workbench-drawing" className="workbench__drawing" />
        <main id="workbench-main" className="workbench__main" />
        <footer id="workbench-footer" className="workbench__footer">
            <span>@shrub/core by Jeremy Vainavicz · © {new Date().getFullYear()} Adam</span>
        </footer>
    </div>
);
