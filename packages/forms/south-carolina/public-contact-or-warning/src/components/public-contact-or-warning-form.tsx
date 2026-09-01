import React from "react";
import { FForm, FPageCollection, PageModel } from "@forms/core";
import { RecordPageModel } from "../models/record-page/record-page";
import { PublicContactOrWarningFormModel } from "../models/public-contact-or-warning-form";
import RecordPage from "./record-page/record-page";

interface IPublicContactOrWarningFormProps {
    /** The public contact/warning form model. */
    readonly form: PublicContactOrWarningFormModel;
    /** An indicator whether the report should be rendered read only. */
    readonly isReadOnly: boolean;
    /** Invoked to confirm deleting a page before it is removed; if omitted, the page is removed without confirmation. */
    readonly confirmDeletePage?: (page: PageModel) => Promise<boolean>;
    readonly onChange?: (form: PublicContactOrWarningFormModel) => void;
}

/** Defines the public contact/warning form. */
export default function PublicContactOrWarningForm({ form, isReadOnly, onChange, confirmDeletePage }: IPublicContactOrWarningFormProps): React.JSX.Element {
    return (
        <FForm form={form}>
            <FPageCollection
                form={form}
                onChange={onChange}
                isReadOnly={isReadOnly}
                confirmDeletePage={confirmDeletePage}
                groups={[
                    {
                        pageDefinition: form.recordPage,
                        children: (page, index) => (
                            <RecordPage
                                recordPage={page as RecordPageModel}
                                isReadOnly={isReadOnly}
                                onChange={(updated) => onChange?.(form.set(form.recordPage, form.getRecordPageCollection().replace(index, updated)))}
                            />
                        )
                    }
                ]}
            />
        </FForm>
    );
}
