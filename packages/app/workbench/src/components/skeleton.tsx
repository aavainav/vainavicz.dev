import React from "react";

/** The skeleton of a page, drawn in the editor while the modules that will answer its path are still loading, and while a page's chunk loads: a tab strip with one tab, then a headline over two lines and three paragraphs, as bars that pulse. Screen readers are told it is loading, and hear none of the bars. */
export const Skeleton = (): React.JSX.Element => (
    <section id="workbench-skeleton" className="skeleton" aria-busy="true" aria-label="Loading">
        <div className="skeleton__tabs" aria-hidden="true">
            <span className="skeleton__tab"><span className="skeleton__bar skeleton__bar--tab" /></span>
        </div>
        <div className="skeleton__page" aria-hidden="true">
            <div className="skeleton__group">
                <span className="skeleton__bar skeleton__bar--title" />
                <span className="skeleton__bar skeleton__bar--title skeleton__bar--end" />
            </div>
            <div className="skeleton__group">
                <span className="skeleton__bar" />
                <span className="skeleton__bar" />
                <span className="skeleton__bar skeleton__bar--end" />
            </div>
            <div className="skeleton__group">
                <span className="skeleton__bar skeleton__bar--heading" />
                <span className="skeleton__bar skeleton__bar--end" />
            </div>
            <div className="skeleton__group">
                <span className="skeleton__bar skeleton__bar--heading" />
                <span className="skeleton__bar skeleton__bar--end" />
            </div>
        </div>
    </section>
);
