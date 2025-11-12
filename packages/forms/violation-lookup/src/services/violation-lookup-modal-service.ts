import { ModalManager } from "@forms/core";
import { IService } from "@forms/service-registry";

import ViolationLookupModalComponent from "../components/violation-lookup-content.vue";

export interface IViolationLookupModalService extends IService {
    showLookupModal(): Promise<void>;
}

export class ViolationLookupModalService implements IViolationLookupModalService {
    readonly name: string = "violation-lookup-modal-service";

    public async showLookupModal(): Promise<void> {
        await ModalManager.showModal({
            title: "Violation Lookup",
            content: ViolationLookupModalComponent,
            size: "lg",
            persistent: false,
            actions: [
                {
                    title: "Cancel",
                    invoke: () => Promise.resolve({ result: true })
                }
            ]
        });
    }
}