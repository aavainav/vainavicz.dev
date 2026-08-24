import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";

import { IEthosTabService, IGetCompanionsResult } from "../../../../services/tabs";

/** Defines the companions component that gets rendered inside the `showCompanionsModal`. */
export const Companions = (): React.JSX.Element => {
    const ethosTabService = useService<IEthosTabService>(IEthosTabService);

    return (
        <CAsyncLoader op={() => ethosTabService.getCompanions()}>
            {(result: IGetCompanionsResult) => (
                <>
                    {result && result.success && result.result && result.result.length > 0 ? (
                        result.result.map((data) => {
                            return (
                                <div>{data}</div>
                            );
                        })
                    ) : (
                        <div>{result && result.errors}</div>
                    )}
                </>
            )}
        </CAsyncLoader>
    );
}