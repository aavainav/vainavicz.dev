import React from "react";

export default function TicketBookButton(): React.JSX.Element {
    return (
        <>
            <button id="ticket-book-button" className="btn btn-light" data-bs-toggle="collapse" data-bs-target="#ticket-book" type="button">
                <i className="bi bi-journals" />
            </button>
        </>
    );
}
