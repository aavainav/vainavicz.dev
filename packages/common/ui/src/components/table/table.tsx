import React from "react";

import { ITable } from "./model";

import { CSpinner } from "../spinner";
import { CTableCell } from "./table-cell";
import { CPaginationVisibility, CTablePagination } from "./table-pagination";
import { CTableRow } from "./table-row";

interface ICTableProps {
    /** The unique id of the table. */
    readonly id: string;
    /** An optional prop for showing the pagination; default to auto. */
    readonly pagination?: CPaginationVisibility;
    /** Defines the table model. */
    readonly table: ITable;
}

/** Defines the table component. */
export default function CTable({ id, pagination, table }: ICTableProps): React.JSX.Element {
    return (
        <div id={id}>
            {table.loading ? (
                <div className="d-flex border p-4 justify-content-center">
                    <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing data...</span>
                </div>
            ) : (
                <div>
                    <table className="table">
                        <thead>
                            <tr>
                                {table && table.columns.map((column, index) => {
                                    return <th key={`col_${index}`}>{column.title}</th>
                                })}
                            </tr>
                        </thead>
                        <tbody>
                            {table && table.current.map((item, index) => {
                                return (
                                    <tr key={table.getKey(item)}>
                                        {table.columns.map((column, colIndex) => (
                                            <CTableCell 
                                                key={colIndex} 
                                                item={item} 
                                                column={column}
                                            />
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    <CTablePagination pagination={pagination} table={table} />
                </div>
            )}
        </div>
    );
}

CTable.Row = CTableRow;
CTable.Cell = CTableCell;