import React, { useState } from "react";
import { IFilter, IFilterComposition, LogicalOperator, TicketNumberType, TicketSourceType } from "@api/ethos";

import { CButton } from "@common/ui/dist/components/button";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";

interface ITicketNumberListTableFilterProps {
    /** Invoked with the composed filter (or undefined when no criteria are set) whenever the user submits a search. */
    readonly onSearch: (filter?: IFilterComposition) => void;
}

const numberTypeOptions = Object.values(TicketNumberType).filter((value): value is TicketNumberType => typeof value === "number");
const sourceTypeOptions = Object.values(TicketSourceType).filter((value): value is TicketSourceType => typeof value === "number");

/** Defines the filter bar for narrowing the ticket number list on the table. */
export const TicketNumberListTableFilter = ({ onSearch }: ITicketNumberListTableFilterProps): React.JSX.Element => {
    const [number, setNumber] = useState<string>("");
    const [numberType, setNumberType] = useState<string>("");
    const [sourceType, setSourceType] = useState<string>("");

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
        event.preventDefault();

        const filters: Array<IFilter> = [];
        if (number.trim()) filters.push({ field: "number", operator: "contains", value: number.trim() });
        if (numberType !== "") filters.push({ field: "numberType", operator: "=", value: parseInt(numberType, 10) });
        if (sourceType !== "") filters.push({ field: "sourceType", operator: "=", value: parseInt(sourceType, 10) });

        onSearch(filters.length > 0
            ? { logic: LogicalOperator.and, filters: [{ logic: LogicalOperator.and, filters }] }
            : undefined);
    };

    return (
        <form onSubmit={handleSubmit}>
            <CGrid type="fluid">
                <CGrid.Row>
                    <CGrid.Column>
                        <CFormControl label="Ticket Number" labelFor="ticket-number-filter__number">
                            <CFormInput
                                id="ticket-number-filter__number"
                                placeholder="Search by number, prefix, or suffix"
                                value={number}
                                onChange={(newValue) => setNumber(newValue)}
                            />
                        </CFormControl>
                    </CGrid.Column>
                    <CGrid.Column>
                        <CFormControl label="Type" labelFor="ticket-number-filter__type">
                            <select
                                id="ticket-number-filter__type"
                                className="form-select"
                                value={numberType}
                                onChange={(event) => setNumberType(event.target.value)}
                            >
                                <option value="">All Types</option>
                                {numberTypeOptions.map((value) => (
                                    <option key={value} value={value}>{TicketNumberType[value]}</option>
                                ))}
                            </select>
                        </CFormControl>
                    </CGrid.Column>
                    <CGrid.Column>
                        <CFormControl label="Source" labelFor="ticket-number-filter__source">
                            <select
                                id="ticket-number-filter__source"
                                className="form-select"
                                value={sourceType}
                                onChange={(event) => setSourceType(event.target.value)}
                            >
                                <option value="">All Sources</option>
                                {sourceTypeOptions.map((value) => (
                                    <option key={value} value={value}>{TicketSourceType[value]}</option>
                                ))}
                            </select>
                        </CFormControl>
                    </CGrid.Column>
                    <CGrid.Column auto>
                        <div className="d-flex align-items-end h-100">
                            <CButton id="ticket-number-filter__submit" type="submit" variant="outline-secondary">
                                Search
                            </CButton>
                        </div>
                    </CGrid.Column>
                </CGrid.Row>
            </CGrid>
        </form>
    );
}
