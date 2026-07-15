import React, { useRef } from "react";
import { useService } from "@common/react";
import { useDisposables } from "@common/ui/dist/utils/disposable";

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

export default function ToastHost(): React.JSX.Element | null {
    const disposables = useDisposables();
    const toastService = useService<IToastService>(IToastService);

    const toasts = useRef<Array<IWorkbenchToastItem>>([]);
    const toastElements = new Map<string, Element>();

    disposables.add(toastService.onShowToast(toast => toasts.current.push(toToastItem(toast))));

    const closeToast = (item: IWorkbenchToastItem): void => {
        const element = toastElements.get(getDOMId(item));
        if (element) {
            const toast = Toast.getInstance(element);

            if (toast) {
                toast.hide();
            }
        }
    }

    const getToastIconClass = (item: IWorkbenchToastItem): string => {
        return {
            "bi-exclamation-circle": item.type === "danger",
            "bi-exclamation-triangle": item.type === "warning",
            "bi-check-circle": item.type === "success",
            "bi-info-circle": item.type === "info",
            "me-1": true,
            "text-danger": item.type === "danger",
            "text-info": item.type === "info",
            "text-success": item.type === "success",
            "text-warning": item.type === "warning"
        };
    }

    const getDOMId = (item: IWorkbenchToastItem): string => {
        return "__toast" + item.id;
    }

    const hasToasts = (): boolean => {
        return !!toasts.current.length;
    }

    const removeToast = (toast: IWorkbenchToastItem): void => {
        for (let i = 0; i < toasts.current.length; i++) {
            if (toasts.current[i].id === toast.id) {
                toasts.current.splice(i, 1);
                break;
            }
        }
    }

    const setToastElement = (element: Element): void => {
        if (element) {
            toastElements.set(element.id, element);
        }
    }

    const showToast = (element: Element): void => {
        const toast = Toast.getOrCreateInstance(element);
        
        element.addEventListener("hidden.bs.toast", () => {
            for (const alert of toasts.current) {
                if (element.id === getDOMId(alert)) {
                    removeToast(alert);
                    break;
                }
            }
        });

        toast.show();
    }

    return (
        <>
            {hasToasts() && (
                <div className="toast-container workbench-toast-container position-fixed p-3 bottom-0 end-0">
                    {toasts.current.map((toast) => (
                        <div
                            key={toast.id}
                            id={getDOMId(toast)}
                            className="toast show" // Note: changed 'hide' to 'show' or logic-based class
                            ref={(el) => setToastElement(el)}
                            role="toast"
                            aria-live="assertive"   
                            aria-atomic="true"
                        >
                            <div className="toast-header">
                                <i className={getToastIconClass(toast)}></i>
                                {/* <strong className="me-auto">{toast.title}</strong> */}
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => closeToast(toast)}
                                    aria-label="Close"
                                ></button>
                            </div>
                            <div className="toast-body">
                                {toast.message}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}