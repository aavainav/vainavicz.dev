import { EventEmitter } from "./event-emitter";
import { PageModel } from "../models/page";

export interface FormAddDeletePagesEvents {
    "add-page": { page: PageModel };
    "delete-page": { index: number };
}

export const formAddDeletePagesEventsEmitter = new EventEmitter<FormAddDeletePagesEvents>();