import React, { useRef } from "react";

import { AppList } from "./app-list";
import { Drawing } from "./drawing";
import { Headline } from "./headline";

/** The front page, in the main area: the list of apps and the headline, over the drawing of the app chosen. */
export const FrontPage = (): React.JSX.Element => {
    const appList = useRef<HTMLUListElement>(null);

    return (
        <>
            <Drawing appList={appList} />
            <AppList ref={appList} />
            <Headline />
        </>
    );
};
