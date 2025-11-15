import { ModalManager } from "@forms/core";
import { IService } from "@forms/service-registry";

import ViolationLookupModalComponent from "../components/violation-lookup-content.vue";

export interface IViolationLookupModalService extends IService {
    showLookupModal(): Promise<void>;
}

/**
 * Service for managing the Violation Lookup modal dialog.
 * 
 * The `ViolationLookupModalService` provides functionality to display a modal dialog
 * for looking up violations. It integrates with the `ModalManager` to configure and
 * display the modal with specific content, size, and actions.
 * 
 * @implements IViolationLookupModalService
 */
export class ViolationLookupModalService implements IViolationLookupModalService {
    readonly name: string = "violation-lookup-modal-service";

    /**
     * Displays the Violation Lookup modal dialog.
     * 
     * This method uses the `ModalManager` to show a modal with the title "Violation Lookup".
     * The modal includes a content component (`ViolationLookupModalComponent`), is non-persistent,
     * and has two actions: "Cancel" and "Select".
     * 
     * - The "Cancel" action resolves immediately with a result of `true`.
     * - The "Select" action is marked as primary and is intended to handle the selection of a violation.
     *   The logic for selecting a violation is currently a placeholder and needs to be implemented.
     * 
     * @returns A promise that resolves when the modal is shown and an action is invoked.
     */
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
                },
                {
                    title: "Select",
                    primary: true,
                    invoke: async () => {
                        Promise.resolve({ result: true });

                        // TODO: Implement the logic for selecting a violation

                        return { result: true };
                    }
                }
            ]
        });
    }
}