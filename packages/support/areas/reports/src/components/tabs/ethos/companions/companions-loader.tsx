import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";

import { CompanionsNavTab } from "./companions-navtab";
import { IEthosTabService, ILoadCompanionsResult } from "../../../../services/tabs";

/** Defines the companions loader component that will load companions for the `showCompanionsModal`. */
export const CompanionsLoader = (): React.JSX.Element => {
    const ethosTabService = useService<IEthosTabService>(IEthosTabService);

    return (
        <CAsyncLoader op={() => ethosTabService.loadCompanions()}>
            {(result: ILoadCompanionsResult) => (
                <>
                    {result && result.success ? (
                        <CompanionsNavTab />
                    ) : (
                        <div>No companions were found for the current report.</div>
                    )}
                </>
            )}
        </CAsyncLoader>
    );
}