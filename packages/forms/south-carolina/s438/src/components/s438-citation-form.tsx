import React from "react";
import { FForm, FPageCollection } from "@forms/core";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";
import { S438FormModel } from "../models/s438-form";
import FrontPage from "./front-page/front-page";
import NoticePage from "./notice-page/notice-page";

interface IS438FormProps {
    readonly form: S438FormModel;
    onChange?: (form: S438FormModel) => void;
}

export default function S438Form({ form, onChange }: IS438FormProps): React.JSX.Element {
    return (
        <FForm form={form}>
            <FPageCollection
                form={form}
                onChange={onChange}
                groups={[
                    {
                        pageDefinition: form.frontPage,
                        children: (page, index) => (
                            <FrontPage
                                frontPage={page as FrontPageModel}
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
