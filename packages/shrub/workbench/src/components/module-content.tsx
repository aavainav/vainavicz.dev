import React from "react";

import { IModulePage } from "../models/module-page";

/** Defines the module content's props. */
interface IModuleContentProps {
    /** What the module gave its page to show. */
    readonly page: IModulePage;
}

/** What a module gives its page to show: what it is for, the code to use it with, and the module at work. One with no code, or nothing to see, has no part for it. */
export const ModuleContent = ({ page }: IModuleContentProps): React.JSX.Element => {
    const { demo: Demo, description, sample } = page;

    return (
        <div className="module-content">
            <p id="workbench-module__description" className="module-content__description">{description}</p>
            {sample && (
                <section>
                    <h2 className="module-content__title">Use it</h2>
                    <pre id="workbench-module__sample" className="module-content__sample"><code>{sample}</code></pre>
                </section>
            )}
            {Demo && (
                <section>
                    <h2 className="module-content__title">Demo</h2>
                    <div id="workbench-module__demo" className="module-content__demo"><Demo /></div>
                </section>
            )}
        </div>
    );
};
