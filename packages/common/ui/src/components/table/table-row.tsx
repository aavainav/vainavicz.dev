import * as React from "react";

interface ICTableRowProps {

}

/** Defines the table row component. */
export default function CTableRow({ children }: React.PropsWithChildren<ICTableRowProps>): React.JSX.Element {
    return (
        <tr>
            {children}
        </tr>
    );
}