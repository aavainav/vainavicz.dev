import React from "react";
import CForm from "@core/ui/dist/components/form";
import CFormInput from "@core/ui/dist/components/form-input";
import CPage from "@core/ui/dist/components/page";
import CPageContent from "@core/ui/dist/components/page/page-content";
import CPageHeader from "@core/ui/dist/components/page/page-header";

interface IGeneralProps {
    readonly title?: string;
    readonly subtitle?: string;
}

interface IGeneralState {
}

export default class General extends React.Component<IGeneralProps, IGeneralState> {
    render() {
        const { title, subtitle } = this.props;

        return (
            <div>
                <h1>General</h1>
                <CPage>
                    <CPageHeader title={title} subtitle={subtitle} />
                    <CPageContent>
                        <CForm>
                            <CFormInput id="formId" label="Form Instance Id: " />
                        </CForm>
                    </CPageContent>
                </CPage>
            </div>
        );
    }
}