import React from "react";

import { Panel } from "./panel";
import { StatusBar } from "./status-bar";

/** The dock along the bottom of the site: the panel, closed until opened, over the status bar, which opens it. The workbench places it. */
export const Dock = (): React.JSX.Element => (
    <>
        <Panel />
        <StatusBar />
    </>
);
