import React from "react";
import { IIndexedDbData } from "@api/ethos";

interface IIndexDbDataProps {
    readonly indexedDbData?: Array<IIndexedDbData>;
}

/** Defines the indexed db data component that will display serialized data related to the report. */
export const IndexedDbData = ({ indexedDbData }: IIndexDbDataProps): React.JSX.Element => {
    return (
        <>
            {indexedDbData && indexedDbData.length > 1 ? <div></div> : <div>No indexed db data results were found for the report user.</div>}
        </>
    );
}