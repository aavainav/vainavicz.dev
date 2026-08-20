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

    const pageNumbers = Array.from({ length: table.last }, (_, i) => i + 1);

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

                {pageNumbers.map((i) => (
                    <li key={i} className={getPageButtonClass(i)}>
                        <a 
                            href="#_" 
                            className="page-link" 
                            onClick={(event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); loadPage(i); }}
                        >
                            {i}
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