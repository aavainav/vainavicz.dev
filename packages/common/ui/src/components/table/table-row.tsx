import * as React from "react";

export interface ICTableRowProps {

}

/** Defines the table row component. */
export const CTableRow = ({ children }: React.PropsWithChildren<ICTableRowProps>): React.JSX.Element => {
    return (
        <tr>
            {children}
        </tr>
    );
}