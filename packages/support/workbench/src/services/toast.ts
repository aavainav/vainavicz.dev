import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";

export const IToastService = createService<IToastService>("workbench-toast-service");

export interface IToastService {
    readonly onShowToast: IEvent<IWorkbenchToast>;
    showToast(Toast: IWorkbenchToast): void;
}

export interface IWorkbenchToast {
    readonly message: string;
    readonly title?: string;
    readonly type: "danger" | "info" | "success" | "warning";
}

@Singleton
export class ToastService implements IToastService {
    private readonly _showToast = new EventEmitter<IWorkbenchToast>("show-toast");

    get onShowToast(): IEvent<IWorkbenchToast> {
        return this._showToast.event;
    }

    showToast(Toast: IWorkbenchToast): void {
        // simply raise the event and let the internal UI components handle it
        this._showToast.emit(Toast);
    }
}