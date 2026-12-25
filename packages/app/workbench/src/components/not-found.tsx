import React from "react";
import { useLocation, Link } from "react-router";

import { Skeleton } from "./skeleton";
import { useModulesLoading } from "./use-modules-loading";

/** Drawn in the editor for a path no area answers, and by an area for a path it answers but finds nothing at (`/project/<unknown id>`). While any module is still loading it draws the skeleton instead, as the module that answers the path may yet arrive. */
export default function NotFound(): React.JSX.Element {
    const { pathname } = useLocation();
    const loading = useModulesLoading();

    if (loading) {
        return <Skeleton />;
    }

    return (
        <section id="workbench-not-found" className="not-found">
            <h1 className="not-found__title">Not found</h1>
            <p className="not-found__text">No module answers <code>{pathname}</code>.</p>
            <Link id="workbench-not-found__home" to="/">Back to the start</Link>
        </section>
    );
}
