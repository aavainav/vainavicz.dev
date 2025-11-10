import { IModalOptions } from "../services/modal-manager";
import { EventEmitter } from "./event-emitter";

export interface IModalEvents {
    "modal-show": IModalOptions;
}

export const modalEventsEmitter = new EventEmitter<IModalEvents>();