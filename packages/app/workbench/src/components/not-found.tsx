import React from "react";
import { useLocation, Link } from "react-router";

/** Drawn in the editor for a path no area answers. */
export default function NotFound(): React.JSX.Element {
    const { pathname } = useLocation();

    return (
        <section id="workbench-not-found" className="not-found">
            <h1 className="not-found__title">Not found</h1>
            <p className="not-found__text">No module answers <code>{pathname}</code>.</p>
            <Link id="workbench-not-found__home" to="/">Back to the start</Link>
        </section>
    );
}
