import React, { useRef, useState } from "react";
import { IFilterComposition, ITicketNumber } from "@api/ethos";
import { useService } from "@common/react";

import { ICsvColumn, downloadCsv, toCsvHeader, toCsvRow } from "@common/csv";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CSpinner } from "@common/ui/dist/components/spinner";
import { useAsyncDataTable } from "@common/ui/dist/components/table";

import { IToastService } from "@support/workbench";

import { ticketNumberColumns, TicketNumberListTable, TicketNumberListTableFilter  } from "./ticket-number-list";
import { ITicketNumberService } from "../services";

const pageSize = 25;
const exportPageSize = 1000;

const csvColumns: Array<ICsvColumn<ITicketNumber>> = ticketNumberColumns.map(column => ({
    title: column.title,
    value: (item: ITicketNumber) => "value" in column ? column.value(item) : ""
}));

/** Defines the overview component for showing agency ticket numbers. */
export default function TicketNumbers(): React.JSX.Element {
    const ticketNumberService = useService<ITicketNumberService>(ITicketNumberService);
    const toastService = useService<IToastService>(IToastService);

    const filterRef = useRef<IFilterComposition | undefined>(undefined);
    const [isExporting, setIsExporting] = useState<boolean>(false);
    const [exportProgress, setExportProgress] = useState<number>(0);

    const table = useAsyncDataTable<ITicketNumber>({
        columns: ticketNumberColumns,
        pageSize,
        getKey: ticketNumber => ticketNumber.id,
        fetchPage: (page, size) => ticketNumberService.getTicketNumbers({ pageNumber: page, pageSize: size, filter: filterRef.current })
    });

    const handleSearch = (filter?: IFilterComposition): void => {
        filterRef.current = filter;

        if (table.page === 1) {
            table.reloadPage();
        }
        else {
            table.loadPage(1);
        }
    };

    const handleExport = async (): Promise<void> => {
        setIsExporting(true);
        setExportProgress(0);

        try {
            const rows: Array<string> = [];
            let page = 1;
            let totalRecords = 0;

            do {
                const result = await ticketNumberService.getTicketNumbers({ pageNumber: page, pageSize: exportPageSize, filter: filterRef.current });
                totalRecords = result.totalRecords;
                rows.push(...result.data.map(item => toCsvRow(item, csvColumns)));
                setExportProgress(rows.length);
                page++;
            } while (rows.length < totalRecords);

            downloadCsv([toCsvHeader(csvColumns), ...rows].join("\r\n"), `ticket-numbers-${new Date().toISOString().slice(0, 10)}.csv`);
        }
        catch (err) {
            toastService.showToast({ title: "Error", message: "Failed to export ticket numbers.", type: "danger" });
        }
        finally {
            setIsExporting(false);
        }
    };

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Ticket Numbers" subtitle="View or export agency ticket numbers.">
                    <CButton
                        id="page-header-export-ticket-numbers__button"
                        type="button"
                        variant="secondary"
                        disabled={isExporting}
                        onClick={handleExport}
                    >
                        {isExporting ? (
                            <>
                                <CSpinner size="sm" />
                                <span className="ms-2">Exporting... {exportProgress.toLocaleString()}</span>
                            </>
                        ) : (
                            <>
                                <CIcon icon="download" size="sm" />
                                <span className="ms-2">Export CSV</span>
                            </>
                        )}
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <TicketNumberListTableFilter onSearch={handleSearch} />
                        </CGrid.Row>
                        <CGrid.Row>
                            <TicketNumberListTable table={table} />
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}
