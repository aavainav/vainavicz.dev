import React from "react";
import { TicketBook } from "@forms/ticket-book";

export default function TicketBookButton(): React.JSX.Element {
    return (
        <>
            <TicketBook className="collapse" />
            <button id="ticket-book-button" className="btn btn-light" data-bs-toggle="collapse" data-bs-target="#ticket-book" type="button">
                <i className="bi bi-journals" />
            </button>
        </>
    );
}
