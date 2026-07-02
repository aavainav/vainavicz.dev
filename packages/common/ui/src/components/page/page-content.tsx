import * as React from "react";

interface ICPageContentProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

interface ICPageContentState {
}

export default class CPageContent extends React.Component<ICPageContentProps, ICPageContentState> {
    render() {
        return (
            <div className="c-page__content">
                {this.props.children}
            </div>
        );
    }
}