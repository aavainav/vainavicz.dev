import React, { useLayoutEffect, useRef, useState } from "react";
import Toast from "bootstrap/js/dist/toast";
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

    const [toasts, setToasts] = useState<Array<IWorkbenchToastItem>>([]);
    const toastElements = useRef(new Map<string, HTMLElement>());

    disposables.add(toastService.onShowToast(toast => {
        setToasts(prev => [...prev, toToastItem(toast)]);
    }));
    
    useLayoutEffect(() => { toastElements.current.clear(); }, []);

    useLayoutEffect(() => {
        for (const element of toastElements.current.values()) {
            if (element.classList.contains("hide")) {
                showToast(element);
            }
        }
    });

    const closeToast = (item: IWorkbenchToastItem): void => {
        const element = toastElements.current.get(getDOMId(item));
        if (element) {
            const toast = Toast.getInstance(element);

            if (toast) {
                toast.hide();
            }
        }
    }

    const getToastIconClass = (item: IWorkbenchToastItem): string => {
        const classes = {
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

        return Object.entries(classes)
            .filter(([_, isEnabled]) => isEnabled)
            .map(([className]) => className)
            .join(" ");
    };

    const getDOMId = (item: IWorkbenchToastItem): string => {
        return "__toast" + item.id;
    }

    const hasToasts = (): boolean => {
        return !!toasts.length;
    }

    const removeToast = (toastToRemove: IWorkbenchToastItem): void => {
        setToasts(prev => prev.filter(toast => toast.id !== toastToRemove.id));
    };

    const setToastElement = (element: HTMLElement | null): void => {
        if (element) {
            toastElements.current.set(element.id, element);
        }
    }

    const showToast = (element: HTMLElement): void => {
        const toast = Toast.getOrCreateInstance(element);
        
        element.addEventListener("hidden.bs.toast", () => {
            for (const toast of toasts) {
                if (element.id === getDOMId(toast)) {
                    removeToast(toast);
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
                    {toasts.map((toast) => (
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