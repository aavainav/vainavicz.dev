import React from "react";

export type CAlertType = "danger" | "info" | "success" | "warning";

interface ICAlertProps {
    /** The type of alert to display in the ui. */
    readonly type: CAlertType;
    /** An indicator whether the alert component is dismissable or not; default to false. */
    readonly dismissible?: boolean;
}

/** Defines the alert component. */
export default function CAlert({ type, dismissible = false, children }: React.PropsWithChildren<ICAlertProps>): React.JSX.Element {
    const getAlertIconClass = (type: CAlertType): string => {
        const icons: Record<string, string> = {
            danger: "exclamation-circle text-danger",
            warning: "exclamation-triangle text-warning",
            success: "check-circle text-success",
            info: "info-circle text-info",
        };

        return `me-2 bi-${icons[type] || ""}`;
    };

    return (
        <div className={`alert alert-${type}`} role="alert">
            <i className={`bi ${getAlertIconClass(type)}`}></i>
            {children}
        </div>
    );
}