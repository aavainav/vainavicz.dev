import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";

import { IEthosTabService } from "../../../../services/tabs";

/** Defines the companions component that gets rendered inside the `showCompanionsModal`. */
export const Companions = (): React.JSX.Element => {
    const ethosTabService = useService<IEthosTabService>(IEthosTabService);

    return (
        <CAsyncLoader op={() => ethosTabService.getCompanions()}>
            {(result: any) => (
                <>
                    {result && result.success && result.result && result.result.length > 1 ? (
                        result.result.map((item) => {
                            return (
                                <div>{item.data}</div>
                            );
                        })
                    ) : (
                        <div>{result && result.error}</div>
                    )}
                </>
            )}
        </CAsyncLoader>
    );
}