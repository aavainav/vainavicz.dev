import React from "react";
import { TableColumn, ITableValueColumn } from "./model";

export interface ICTableCellProps {
    /** The table column. */
    readonly column: TableColumn;
    /** The item to display in the cell. */
    readonly item: object;
    /** True if this is the first row. */
    readonly isFirstRow?: boolean;
}

/** Defines the table cell component. */
export const CTableCell = ({ column, item }: ICTableCellProps): React.JSX.Element => {
    const isValueColumn = (col: TableColumn): col is ITableValueColumn => {
        return "value" in col && typeof col.value === "function";
    };

    let content: React.ReactNode = null;

    if (isValueColumn(column)) {
        content = column.value(item);
    } 
    
    return (
        <td>
            {content}
        </td>
    );
};