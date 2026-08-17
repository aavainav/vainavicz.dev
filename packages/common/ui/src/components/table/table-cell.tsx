import * as React from "react";

interface ICTableCellProps {

}

/** Defines the table cell component. */
export default function CTableCell({ children }: React.PropsWithChildren<ICTableCellProps>): React.JSX.Element {
    return (
        <tr>
            {children}
        </tr>
    );
}