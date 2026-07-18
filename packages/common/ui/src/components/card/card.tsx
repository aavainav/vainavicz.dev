import * as React from "react";

interface ICCardProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

export default function CCard({ children }: ICCardProps ): React.JSX.Element {
    return (
        <div className="c-card card shadow-sm">
            {children}
        </div>
    );
}