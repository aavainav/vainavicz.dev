import * as React from "react";

interface ICCardBodyProps {
    /** The title to be displayed in the card body. */
    readonly title?: string;
    /** The subtitle to be displayed in the card body. */
    readonly subtitle?: string;
    /** The content to be rendered inside the card body. */
    readonly children?: React.ReactNode;
}

interface ICCardBodyState {
}

export default class CCardBody extends React.Component<ICCardBodyProps, ICCardBodyState> {
    render() {
        const { title, subtitle, children } = this.props;

        return (
            <div className="c-card-body card-body">
                {title && <h5 className="card-title">{title}</h5>}
                {subtitle && <p className="card-subtitle">{subtitle}</p>}
                {children}
            </div>
        );
    }
}