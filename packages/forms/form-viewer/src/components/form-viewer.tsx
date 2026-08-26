import React, { useEffect, useState } from "react";
import { FAsyncLoader, FormModel, PageDefinition, PageModel } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { NcicSearchWindow } from "@forms/ncic";
import { ServiceRegistry } from "@forms/service-registry";
import { FormViewerManager, IFormPackage } from "../services/form-viewer-manager";
import NotificationService, { INotification, NotificationType } from "../services/notification-service";
import FormViewerOptions from "./form-viewer-options";
import Notification from "./notifications/notification";

interface IFormViewerProps {
    readonly id: string;
}

export default function FFormViewer({ id }: IFormViewerProps): React.JSX.Element {
    const [notifications, setNotifications] = useState<INotification[]>([]);
    const [form, setForm] = useState<FormModel>();

    const serviceRegistry = ServiceRegistry.get();
    const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
    const notificationService = serviceRegistry.getService<NotificationService>("notification-service");

    useEffect(() => {
        const unsubscribe = notificationService.subscribe(setNotifications);
        notificationService.notify("Welcome to the app!", NotificationType.info);

        return () => {
            unsubscribe();
            FormViewerManager.unload();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div id="f-form-viewer" className="d-flex flex-column">
            <FAsyncLoader<IFormPackage>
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
            </FAsyncLoader>
        </div>
    );
}
