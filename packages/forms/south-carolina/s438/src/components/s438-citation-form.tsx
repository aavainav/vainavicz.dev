import React from "react";
import { FForm, FPageCollection } from "@forms/core";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";
import { S438FormModel } from "../models/s438-form";
import FrontPage from "./front-page/front-page";
import NoticePage from "./notice-page/notice-page";

interface IS438FormProps {
    /** The S438 citation form model. */
    readonly form: S438FormModel;
    /** An indicator whether the report should be rendered read only. */
    readonly isReadOnly: boolean;
    onChange?: (form: S438FormModel) => void;
}

/** Defines the S438 citation form. */
export default function S438Form({ form, isReadOnly, onChange }: IS438FormProps): React.JSX.Element {
    return (
        <FForm form={form}>
            <FPageCollection
                form={form}
                onChange={onChange}
                isReadOnly={isReadOnly}
                groups={[
                    {
                        pageDefinition: form.frontPage,
                        children: (page, index) => (
                            <FrontPage
                                frontPage={page as FrontPageModel}
                                isReadOnly={isReadOnly}
                                onChange={(updated) => onChange?.(form.set(form.frontPage, form.getFrontPageCollection().replace(index, updated)))}
                            />
                        )
                    },
                    {
                        pageDefinition: form.noticePage,
                        children: (page) => <NoticePage noticePage={page as NoticePageModel} />
                    }
                ]}
            />
        </FForm>
    );
}
