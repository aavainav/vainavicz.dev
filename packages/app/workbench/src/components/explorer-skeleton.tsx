import React from "react";

/** The explorer's skeleton, drawn until the first area registers while modules are still loading: two sections of bars, a heading over one link, then a heading over three. Hidden from screen readers, as the editor's skeleton says it is loading. */
export const ExplorerSkeleton = (): React.JSX.Element => (
    <div id="workbench-explorer__skeleton" className="skeleton skeleton--explorer" aria-hidden="true">
        <div className="skeleton__section">
            <span className="skeleton__bar skeleton__bar--label" />
            <span className="skeleton__bar skeleton__bar--link" />
        </div>
        <div className="skeleton__section">
            <span className="skeleton__bar skeleton__bar--label" />
            <span className="skeleton__bar skeleton__bar--link" />
            <span className="skeleton__bar skeleton__bar--link" />
            <span className="skeleton__bar skeleton__bar--link skeleton__bar--end" />
        </div>
    </div>
);
