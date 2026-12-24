import React from "react";
import type { RouteObject } from "react-router";
import { useRoutes } from "react-router";

import { IWorkbenchArea, IWorkbenchRoute } from "../services";
import { AreaLoader } from "./area-loader";
import NotFound from "./not-found";

/** Defines the area routes' props. */
export interface IAreaRoutesProps {
    /** The areas registered so far, in menu order. */
    readonly areas: ReadonlyArray<IWorkbenchArea>;
}

/** An area's route as react-router takes it, loading the area's page where the route says. */
function toRouteObject(route: IWorkbenchRoute): RouteObject {
    const element = <AreaLoader route={route} />;
    return route.index ? { element, index: true } : { element, path: route.path };
}

/** The editor's routes: each area's, as the areas register, and not-found for a path none answers. The workbench's own route takes every path (`/*`), so these are drawn within it. */
export const AreaRoutes = ({ areas }: IAreaRoutesProps): React.JSX.Element | null =>
    useRoutes([...areas.map(area => toRouteObject(area.menu.route)), { element: <NotFound />, path: "*" }]);
