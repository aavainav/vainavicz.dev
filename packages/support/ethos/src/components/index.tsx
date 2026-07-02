import React from "react";
import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

interface IEthosProps {
    readonly title?: string;
    readonly subtitle?: string;
}

interface IEthosState {
}

export default class Ethos extends React.Component<IEthosProps, IEthosState> {
    render() {
        const { title, subtitle } = this.props;

        return (
            <CPage>
                <CPageHeader title={title} subtitle={subtitle} />
                <CPageContent>
                    <CForm>
                        <CFormInput id="formId" label="Form Instance Id: " />
                    </CForm>
                </CPageContent>
            </CPage>
        );
    }
}