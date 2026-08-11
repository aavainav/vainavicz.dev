import React from "react";
import { IndexedDbData } from "@support/workbench";

interface IIndexDbDataProps {
    readonly indexedDbData?: Array<IndexedDbData>;
}

/** Defines the indexed db data component that will display serialized data related to the report. */
export const IndexedDbData = ({ indexedDbData }: IIndexDbDataProps): React.JSX.Element => {
    return (
        <>
            {indexedDbData && indexedDbData.length > 1 ? <div></div> : <div>No indexed db data results were found.</div>}
        </>
    );
}