import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";

import { IEthosTabService, IGetIndexedDbDataResult } from "../../../../services/tabs";

interface IIndexDbDataProps {
    readonly uniqueIdentifier: string;
    readonly userId: number;
}

/** Defines the indexeddbdata component that gets rendered inside the `showIndexedDbDataModal`. */
export const IndexedDbData = ({ uniqueIdentifier, userId }: IIndexDbDataProps): React.JSX.Element => {
    const ethosTabService = useService<IEthosTabService>(IEthosTabService);

    return (
        <CAsyncLoader op={() => ethosTabService.getIndexedDbData(uniqueIdentifier, userId)}>
            {(result: IGetIndexedDbDataResult) => (
                <>
                    {result && result.success && result.result && result.result.length > 0 ? (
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