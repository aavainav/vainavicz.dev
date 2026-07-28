import * as React from "react";

export type CAlertType = "danger" | "info" | "success" | "warning";

interface ICAlertProps {
    /** The type of alert to display in the ui. */
    readonly type: CAlertType;
    /** An indicator whether the alert component is dismissable or not. Default to false. */
    readonly dismissible?: boolean;
}

/** Defines the alert component. */
export default function CAlert({ type, dismissible = false, children }: React.PropsWithChildren<ICAlertProps>): React.JSX.Element {
    return (
        <div className={`alert alert-${type}`} role="alert">
            {children}
        </div>
    );
}