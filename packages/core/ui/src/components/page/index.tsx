import * as React from "react";
import CPageBanner from "./page-banner";
import CPageContent from "./page-content";
import CPageHeader from "./page-header";

export { CPageBanner, CPageContent, CPageHeader };

interface ICPageProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

interface ICPageState {
}

export default class CPage extends React.Component<ICPageProps, ICPageState> {
    render() {
        return (
            <div className="c-page">
                <div className="c-page__inner">
                    {this.props.children}
                </div>
            </div>
        );
    }
}