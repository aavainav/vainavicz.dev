import * as React from "react";

interface ICPageBannerProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

interface ICPageBannerState {
}

export default class CPageBanner extends React.Component<ICPageBannerProps, ICPageBannerState> {
    render() {
        return (
            <div className="c-page__banner">
                {this.props.children}
            </div>
        );
    }
}