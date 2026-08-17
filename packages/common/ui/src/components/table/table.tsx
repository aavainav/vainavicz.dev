import * as React from "react";

import { ITable } from "./model";

import { CTableCell } from "./table-cell";
import { CTableRow } from "./table-row";

interface ICTableProps {
    /** The unique id of the table. */
    readonly id: string;
    /** Defines the table model. */
    readonly table: ITable;
}

/** Defines the table component. */
export default function CTable({ id, table, children }: React.PropsWithChildren<ICTableProps>): React.JSX.Element {
    return (
        <div id={id}>
            <table className="table">
                <thead>
                    <tr>
                        {table && table.columns.map((column, index) => {
                            return <th key={`col_${index}`}>{column.title}</th>
                        })}
                    </tr>
                </thead>
                {children}
            </table>
        </div>
    );
}

CTable.Row = CTableRow;
CTable.Cell = CTableCell;