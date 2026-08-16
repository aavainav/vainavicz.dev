import React from "react";
import { useService } from "@common/react";
import { ISessionService } from "@support/workbench";

import { CPage } from "@common/ui/dist/components/page";

export default function Overview(): React.JSX.Element {
    const sessionService = useService<ISessionService>(ISessionService);

    return (
        <CPage>
            <h1>{`Hello, ${sessionService.currentSession?.firstName} ${sessionService.currentSession?.lastName}`}</h1>
        </CPage>
    );
}