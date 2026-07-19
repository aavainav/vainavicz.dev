import * as React from "react";

export type CAlertType = "danger" | "info" | "success" | "warning";

interface ICAlertProps {
    readonly type: CAlertType;
    readonly dismissible?: boolean;
}

export default function CAlert({ dismissible, type }: ICAlertProps): React.JSX.Element {
    return (
        <div>
            {/* Render your alert here */}
        </div>
    );
}