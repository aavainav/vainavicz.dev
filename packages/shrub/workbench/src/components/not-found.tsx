import React from "react";
import { useLocation, Link } from "react-router";

/** What the pages' half shows at an address with nothing at it, or a module the site doesn't have. */
export const NotFound = (): React.JSX.Element => {
    const { pathname } = useLocation();

    return (
        <section id="workbench-not-found" className="not-found">
            <h1 className="not-found__title">Nothing here</h1>
            <p className="not-found__text">There is no page at {pathname}.</p>
            <Link id="workbench-not-found__home" className="not-found__home" to="/">See all the modules</Link>
        </section>
    );
};
