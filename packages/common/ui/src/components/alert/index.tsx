import * as React from "react";

export type CAlertType = "danger" | "info" | "success" | "warning";

interface ICAlertProps {
    readonly type: CAlertType;
    readonly dismissible?: boolean;
}

interface ICAlertState {
}

export default class CAlert extends React.Component<ICAlertProps, ICAlertState> {
    render() {
        return (
            <div>
                {/* Render your alert here */}
            </div>
        );
    }
}