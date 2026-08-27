import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";

export const IAlertService = createService<IAlertService>("report-viewer-alert-service");

export interface IAlertService {
    readonly onShowAlert: IEvent<IWorkbenchAlert>;
    showAlert(alert: IWorkbenchAlert): void;
}

export interface IWorkbenchAlert {
    readonly message: string;
    readonly title?: string;
    readonly type: "danger" | "info" | "success" | "warning";
}

@Singleton
export class AlertService implements IAlertService {
    private readonly _showAlert = new EventEmitter<IWorkbenchAlert>("show-alert");

    get onShowAlert(): IEvent<IWorkbenchAlert> {
        return this._showAlert.event;
    }

    showAlert(alert: IWorkbenchAlert): void {
        // simply raise the event and let the internal UI components handle it
        this._showAlert.emit(alert);
    }
}