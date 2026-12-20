import React, { lazy, Suspense, useMemo } from "react";

import { IPreviewModule } from "../models/project";

/** Defines the preview's props. */
export interface IPreviewProps {
    /** Loads the component the project draws. */
    load: () => Promise<IPreviewModule>;
}

/** What running a project drew: its component, loaded the first time it shows. */
export default function Preview({ load }: IPreviewProps): React.JSX.Element {
    // made once per preview: a lazy component made on every render would load, and mount, over again
    const Drawn = useMemo(() => lazy(load), [load]);

    return (
        <Suspense fallback={<p className="panel__hint">Loading the preview…</p>}>
            <Drawn />
        </Suspense>
    );
}
