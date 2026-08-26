import React, { useState } from "react";
import { ITable } from "./model";

export type CPaginationVisibility = "auto" | "hidden" | "visible";

interface ICTablePaginationProps {
    /** An optional prop for showing the pagination; default to auto. */
    readonly pagination?: CPaginationVisibility;
    /** The table that defines the layout. */
    readonly table: ITable;
}

export const CTablePagination = ({ pagination = "auto", table }: ICTablePaginationProps): React.JSX.Element | null => {
    const [hasPages] = useState<boolean>(table.last > 1);

    const showPagination = (): boolean => {
        if (pagination === "visible") return true;
        if (pagination === "auto") return hasPages;
        return false;
    };

    if (!showPagination()) {
        return null;
    }

    const loadPage = (pageNumber: number): void => {
        if (pageNumber > 0 && pageNumber <= table.last && pageNumber !== table.page) {
            table.loadPage(pageNumber);
        }
    };

    const loadNextPage = (): void => {
        const page = table.pending !== undefined ? table.pending : table.page;
        if (page < table.last) {
            loadPage(page + 1);
        }
    };

    const loadPreviousPage = (): void => {
        const page = table.pending !== undefined ? table.pending : table.page;
        if (page > 0) {
            loadPage(page - 1);
        }
    };

    const getPreviousButtonClass = (): string => {
        return `page-item ${table.page === 1 ? "disabled" : ""}`;
    };

    const getNextButtonClass = (): string => {
        return `page-item ${table.page === table.last ? "disabled" : ""}`;
    };

    const getPageButtonClass = (pageNumber: number): string => {
        return `page-item ${table.page === pageNumber ? "active" : ""}`;
    };

    const maxPagesBeforeWindowing = 9;

    const getPageItems = (): Array<number | "ellipsis"> => {
        if (table.last <= maxPagesBeforeWindowing) {
            return Array.from({ length: table.last }, (_, i) => i + 1);
        }

        const maxAdjacent = 2;
        const items: Array<number | "ellipsis"> = [];

        const start = Math.max(2, table.page - maxAdjacent);
        const end = Math.min(table.last - 1, table.page + maxAdjacent);

        items.push(1);
        if (start > 2) items.push("ellipsis");
        for (let i = start; i <= end; i++) items.push(i);
        if (end < table.last - 1) items.push("ellipsis");
        items.push(table.last);

        return items;
    };

    const pageItems = getPageItems();

    return (
        <div>
            <ul className="pagination justify-content-end mb-0">
                <li className={getPreviousButtonClass()}>
                    <a
                        href="#_"
                        className="page-link"
                        onClick={(event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); loadPreviousPage(); }}
                    >
                        «
                    </a>
                </li>

                {pageItems.map((item, index) => item === "ellipsis" ? (
                    <li key={`ellipsis_${index}`} className="page-item disabled">
                        <span className="page-link">…</span>
                    </li>
                ) : (
                    <li key={item} className={getPageButtonClass(item)}>
                        <a
                            href="#_"
                            className="page-link"
                            onClick={(event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); loadPage(item); }}
                        >
                            {item}
                        </a>
                    </li>
                ))}

                <li className={getNextButtonClass()}>
                    <a 
                        href="#_" 
                        className="page-link" 
                        onClick={(event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); loadNextPage(); }}
                    >
                        »
                    </a>
                </li>
            </ul>
        </div>
    );
};