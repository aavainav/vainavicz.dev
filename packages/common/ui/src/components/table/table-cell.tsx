import * as React from "react";

export interface ICTableCellProps {

}

/** Defines the table cell component. */
export const CTableCell = ({ children }: React.PropsWithChildren<ICTableCellProps>): React.JSX.Element => {
    return (
        <tr>
            {children}
        </tr>
    );
}