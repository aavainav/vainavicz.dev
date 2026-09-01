import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";
import { FormModel } from "../../models/form";

interface IFFormProps {
    readonly form: FormModel;
}

export default function FForm({ form, children }: React.PropsWithChildren<IFFormProps>): React.JSX.Element {
    return (
        <div id="f-form" className={buildClasses("container-fluid", "min-vh-100", form.type === "citation" ? "citation" : form.type === "none" ? "none" : "crash")}>
            <div className="d-flex flex-column align-items-center">{children}</div>
        </div>
    );
}
