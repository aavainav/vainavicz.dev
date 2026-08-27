import React from "react";
import { Outlet } from "react-router";
//import { FAsyncLoader, FormModel, PageDefinition, PageModel } from "@forms/core";
//import { FormViewerManager, IFormPackage } from "../services/form-viewer-manager";

export default function ReportViewer(): React.JSX.Element {
    //const [form, setForm] = useState<FormModel>();

    return (
        <div id="report-viewer" className="d-flex flex-column">
            <Outlet />
            <div id="report-viewer-loader" className="position-fixed bottom-0 end-0 m-4">

            </div>
        </div>
    );
}
