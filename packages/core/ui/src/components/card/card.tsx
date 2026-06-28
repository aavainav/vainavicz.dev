import * as React from "react";

interface ICCardProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

interface ICCardState {
}

export default class CCard extends React.Component<ICCardProps, ICCardState> {
    render() {
        const { children } = this.props;

        return (
            <div className="c-card card shadow-sm">
                {children}
            </div>
        );
    }
}