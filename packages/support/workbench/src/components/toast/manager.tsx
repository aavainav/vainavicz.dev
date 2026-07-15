import React, { useEffect, useState } from "react";
import { useService } from "@common/react";
import { useDisposables } from "@common/ui/dist/utils/disposable";
import CToast from "@common/ui/dist/components/toast";

import { IToastService, IWorkbenchToast } from "../../services/toast";

export interface IWorkbenchToastItem {
    readonly id: number;    
    readonly message: string;
    readonly type: "danger" | "info" | "success" | "warning";
}

let nextId = 1;
function toToastItem(toast: IWorkbenchToast): IWorkbenchToastItem {
    return { 
        id: nextId++,
        message: toast.message,
        type: toast.type
    };
}

export default function ToastManager(): React.JSX.Element | null {
    const disposables = useDisposables();

    const [toasts, setToasts] = useState<Array<IWorkbenchToastItem>>([]);
    const toastService = useService<IToastService>(IToastService);

    useEffect(() => { 
        disposables.add(toastService.onShowToast(toast => {
            setToasts(prev => [...prev, toToastItem(toast)]);
        }));
    }, [disposables, toastService]);

    const removeToast = (id: number) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    return (
        <div className="toast-container workbench-toast-container position-fixed p-3 bottom-0 end-0">
            {toasts.map(toast => (
                <CToast 
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    onClose={() => removeToast(toast.id)} 
                />
            ))}
        </div>
    );
}