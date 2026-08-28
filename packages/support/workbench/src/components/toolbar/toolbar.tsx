import React from "react";
import { useService } from "@common/react";

import { Settings } from "../settings";
import { ISessionService } from "../../services";

export default function Toolbar(): React.JSX.Element {
    const currentSession = useService<ISessionService>(ISessionService).currentSession;

    return (
        <nav className="navbar navbar-expand-lg">
            <span>{currentSession?.agencyName}</span>
            <div className="d-flex ms-auto">
                <Settings />
            </div>
        </nav>
    );
}