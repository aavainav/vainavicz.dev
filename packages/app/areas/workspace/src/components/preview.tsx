import React, { lazy, Suspense, useMemo } from "react";

import { IPreviewModule } from "../models/project";

/** Defines the preview's props. */
export interface IPreviewProps {
    /** The project's file as the visitor has it, which the preview is drawn with. */
    readonly source: string;

    /** Loads the component the project draws. */
    load: () => Promise<IPreviewModule>;
}

/** What the project draws: its component, loaded the first time it shows, drawn with the file as the visitor has it. */
export default function Preview({ load, source }: IPreviewProps): React.JSX.Element {
    // made once per preview: a lazy component made on every render would load, and mount, over again
    const Drawn = useMemo(() => lazy(load), [load]);

    return (
        <Suspense fallback={<p className="workspace__hint">Loading the preview…</p>}>
            <Drawn source={source} />
        </Suspense>
    );
}
