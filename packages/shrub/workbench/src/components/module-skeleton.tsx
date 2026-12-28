import React from "react";

/** The shape of what a module gives its page to show, while the module loads: two lines of words, then a title over a block of code. */
export const ModuleSkeleton = (): React.JSX.Element => (
    <div className="module-skeleton" aria-hidden="true">
        <span className="module-skeleton__line" />
        <span className="module-skeleton__line module-skeleton__line--last" />
        <span className="module-skeleton__title" />
        <span className="module-skeleton__block" />
    </div>
);
