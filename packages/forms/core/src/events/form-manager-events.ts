import { EventEmitter } from "./event-emitter";

export interface FormManagerEvents {
    "add-page": string;
    "delete-page": { success: boolean };
}

export const formManagerEventsEmitter = new EventEmitter<FormManagerEvents>();