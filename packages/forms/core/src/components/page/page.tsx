import React from "react";

interface IFPageProps {
    onDeletePage?: () => void;
    onAddPage?: () => void;
}

export default function FPage({ children, onDeletePage, onAddPage }: React.PropsWithChildren<IFPageProps>): React.JSX.Element {
    return (
        <div className="page bg-white shadow-flat border border-dark p-4 mb-3">
            <div className="d-flex justify-content-end mb-2">
                <button type="button" className="btn btn-danger" onClick={onDeletePage}>
                    <i className="bi bi-x" />
                </button>
            </div>
            {children}
            <div className="d-flex justify-content-end mt-2">
                <button type="button" className="btn btn-light" onClick={onAddPage}>
                    <i className="bi bi-plus" /> Add Page
                </button>
            </div>
        </div>
    );
}
