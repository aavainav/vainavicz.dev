import React from "react";
import CForm from "@core/ui/dist/components/form";
import CFormInput from "@core/ui/dist/components/form-input";
import CPage from "@core/ui/dist/components/page";
import CPageContent from "@core/ui/dist/components/page/page-content";
import CPageHeader from "@core/ui/dist/components/page/page-header";

interface ISearchProps {
    readonly title?: string;
    readonly subtitle?: string;
}

interface ISearchState {
}

export default class Search extends React.Component<ISearchProps, ISearchState> {
    render() {
        const { title, subtitle } = this.props;

        return (
            <CPage>
                <CPageHeader title={title} subtitle={subtitle} />
                <CPageContent>
                    <CForm>
                        <CFormInput id="report-search" placeholder="Report Identifier" />
                    </CForm>
                </CPageContent>
            </CPage>
        );
    }
}