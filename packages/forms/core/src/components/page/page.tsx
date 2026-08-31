import React from "react";

interface IFPageProps {
     /** Invoked when adding a new page to the form. */
    onAddPage?: () => void;
    /** Invoked when deleting a page from the form. */
    onDeletePage?: () => void;
}

/** Defines the page component. This component wraps the actual page of a form, allowing for functionality to modify pages. */
export default function FPage({ children, onAddPage, onDeletePage }: React.PropsWithChildren<IFPageProps>): React.JSX.Element {
    return (
        <div className="page bg-white border border-dark p-4 mb-3">
            {onDeletePage && (
                <div className="d-flex justify-content-end mb-2">
                    <button type="button" className="btn btn-danger" onClick={onDeletePage}>
                        <i className="bi bi-x" />
                    </button>
                </div>
            )}
            {children}
            {onAddPage && (
                <div className="d-flex justify-content-end mt-2">
                    <button type="button" className="btn btn-light" onClick={onAddPage}>
                        <i className="bi bi-plus" /> Add Page
                    </button>
                </div>
            )}
        </div>
    );
}
