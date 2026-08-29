import React from "react";

/** Defines the option for a ticket book. */
export const TicketBookOption = (): React.JSX.Element => {
    return (
        <>
            <button id="ticket-book-button" className="btn btn-light" data-bs-toggle="collapse" data-bs-target="#ticket-book" type="button">
                <i className="bi bi-journals" />
            </button>
        </>
    );
}
