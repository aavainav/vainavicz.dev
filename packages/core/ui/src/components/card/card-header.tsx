import * as React from "react";

interface ICCardHeaderProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

interface ICCardHeaderState {
}

export default class CCardHeader extends React.Component<ICCardHeaderProps, ICCardHeaderState> {
    render() {
        const { children } = this.props;

        return (
            <div className="c-card-header card-header">
                {children}
            </div>
        );
    }
}