import React from "react";
import { ITicketNumber, TicketNumberType, TicketSourceType } from "@api/ethos";
import { CTable, ITable, TableColumn } from "@common/ui/dist/components/table";

function formatDate(value: string): string {
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : date.toLocaleString();
}

const columns: Array<TableColumn<ITicketNumber>> = [
    {
        title: "Number",
        verticalAlign: "center",
        value: (ticketNumber) => `${ticketNumber.prefix ?? ""}${ticketNumber.number}${ticketNumber.suffix ?? ""}`
    },
    {
        title: "Type",
        verticalAlign: "center",
        value: (ticketNumber) => TicketNumberType[ticketNumber.numberType.type]
    },
    {
        title: "Source",
        verticalAlign: "center",
        value: (ticketNumber) => TicketSourceType[ticketNumber.sourceType.type]
    },
    {
        title: "Agency",
        verticalAlign: "center",
        value: (ticketNumber) => ticketNumber.agencyOri
    },
    {
        title: "Created",
        verticalAlign: "center",
        value: (ticketNumber) => formatDate(ticketNumber.created)
    },
    {
        title: "Created By",
        verticalAlign: "center",
        value: (ticketNumber) => ticketNumber.createByFullName
    },
    {
        title: "Last Updated",
        verticalAlign: "center",
        value: (ticketNumber) => formatDate(ticketNumber.lastUpdated)
    },
    {
        title: "Infinite",
        verticalAlign: "center",
        value: (ticketNumber) => ticketNumber.isInfinite ? "Yes" : "No"
    }
];

interface ITicketNumberListProps {
    /** The table model driving the ticket number list. */
    readonly table: ITable<ITicketNumber>;
}

/** Defines the ticket number list table. */
export const TicketNumberListTable = ({ table }: ITicketNumberListProps): React.JSX.Element => {
    return <CTable id="ticket-number-list__table" table={table} />;
}

export { columns as ticketNumberColumns };