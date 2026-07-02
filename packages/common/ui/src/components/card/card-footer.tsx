import * as React from "react";

interface ICCardFooterProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

interface ICCardFooterState {
}

export default class CCardFooter extends React.Component<ICCardFooterProps, ICCardFooterState> {
    render() {
        const { children } = this.props;

        return (
            <div className="c-card-footer card-footer text-muted">
                {children}
            </div>
        );
    }
}