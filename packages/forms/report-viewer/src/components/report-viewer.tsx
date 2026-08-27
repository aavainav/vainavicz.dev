import React from "react";
//import { FAsyncLoader, FormModel, PageDefinition, PageModel } from "@forms/core";
//import { FormViewerManager, IFormPackage } from "../services/form-viewer-manager";

interface IFormViewerProps {
    readonly id: string;
}

export default function ReportViewer({ id }: IFormViewerProps): React.JSX.Element {
    //const [form, setForm] = useState<FormModel>();

    return (
        <div id="f-form-viewer" className="d-flex flex-column">
            {/* <FAsyncLoader<IFormPackage>
                op={async () => {
                    const pkg = await FormViewerManager.load(await formCatalog.get(id));
                    setForm(pkg.form);
                    return pkg;
                }}
            >
                {(pkg) => {
                    const currentForm = form ?? pkg.form;

                    const handleAddPage = async (pageDefinition: PageDefinition<PageModel>) => {
                        const newPage = await pageDefinition.createPage(currentForm).initialize();
                        setForm(currentForm.addPage(newPage, pageDefinition));
                    };

                    return (
                        <div className="container-fluid">
                            <div className="row">
                                <NcicSearchWindow className="col-2 bg-white border-end h-100 position-fixed" />
                                <div className="col p-4 d-flex flex-column">
                                    {notifications.length > 0 && (
                                        <div>
                                            {notifications.map((notification, index) => (
                                                <Notification key={index} notification={notification} />
                                            ))}
                                        </div>
                                    )}
                                    <pkg.component form={currentForm} onChange={setForm} />
                                </div>
                            </div>
                            <FormViewerOptions form={currentForm} formFactory={pkg.formFactory} onAddPage={handleAddPage} />
                        </div>
                    );
                }}
            </FAsyncLoader> */}
        </div>
    );
}
