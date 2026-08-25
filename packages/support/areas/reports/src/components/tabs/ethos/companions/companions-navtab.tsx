import React from "react";
import { useService } from "@common/react";

import { CNavTab } from "@common/ui/dist/components/nav-tab";

import { IEthosTabService } from "../../../../services";

/** Defines the companions navtab component. This will display any companions that were found for the report loaded into the report navtab. */
export const CompanionsNavTab = (): React.JSX.Element => {
    const ethosTabService = useService<IEthosTabService>(IEthosTabService);

    return (
        <CNavTab 
            id="companions-nav-tabs"
            defaultTab={ethosTabService.getCompanionTabs()[0]?.tab.name ?? ""}
            pairs={ethosTabService.getCompanionTabs()}
            style="tabs"
        />
    );
}