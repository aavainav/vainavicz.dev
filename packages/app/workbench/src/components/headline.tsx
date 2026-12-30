import React from "react";

import { ModuleKey } from "./module-key";

/** The front page's title, and what it says of this site. */
export const Headline = (): React.JSX.Element => (
    <div id="workbench-headline" className="headline">
        <h1 className="headline__title">I build apps from <em className="headline__emphasis">small modular code</em></h1>
        <p className="headline__text">This site is one of them. It’s built on Shrub.</p>
        <ModuleKey />
    </div>
);
