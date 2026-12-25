import React, { lazy, useMemo, Suspense } from "react";

import { IWorkbenchRoute } from "../services";
import { Skeleton } from "./skeleton";

/** Defines an area loader's props. */
export interface IAreaLoaderProps {
    /** The route whose page it loads. */
    readonly route: IWorkbenchRoute;
}

/** Loads the page an area's route draws, the first time the route is drawn, and draws it once it arrives; the editor shows the skeleton while it loads. */
export const AreaLoader = ({ route }: IAreaLoaderProps): React.JSX.Element => {
    // made once per route, so a redraw (another area registering) keeps the page mounted rather than loading it again
    const Page = useMemo(() => lazy(route.load), [route]);

    return (
        <Suspense fallback={<Skeleton />}>
            <Page />
        </Suspense>
    );
};
