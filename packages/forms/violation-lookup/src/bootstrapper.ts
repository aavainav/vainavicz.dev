import { ServiceRegistry } from "@forms/service-registry";
import { ViolationCategory } from "./models/violation-details";
import { ViolationLookupService } from "./services/violation-lookup-service";
import { ViolationLookupModalService } from "./services/violation-lookup-modal-service";

export namespace ViolationLookupBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const violationLookupModalService = new ViolationLookupModalService();
        serviceRegistry.registerService(violationLookupModalService.name, violationLookupModalService);

        const violationLookupService = new ViolationLookupService();
        // Preload some violation data
        violationLookupService.setViolations([
            { code: "SPEED01", description: "Speeding in a school zone", category: ViolationCategory.speeding, fineAmount: 150, points: 3, statute: "XX-1234" },
            { code: "REDLIT", description: "Running a red light", category: ViolationCategory.traffic, fineAmount: 100, points: 2, statute: "XX-5678" },
            { code: "DUI001", description: "Driving under the influence", category: ViolationCategory.traffic, fineAmount: 500, points: 4, statute: "XX-9101" },
            { code: "SEATBEL", description: "Not wearing a seatbelt", category: ViolationCategory.equipment, fineAmount: 50, points: 1, statute: "XX-2345" },
            { code: "PARKIL", description: "Illegal parking", category: ViolationCategory.parking, fineAmount: 75, points: 1, statute: "XX-6789" },
            { code: "SPEED02", description: "Speeding in a school zone", category: ViolationCategory.speeding, fineAmount: 150, points: 3, statute: "XX-1234" },
            { code: "REDLIT1", description: "Running a red light", category: ViolationCategory.traffic, fineAmount: 100, points: 2, statute: "XX-5678" },
            { code: "DUI002", description: "Driving under the influence", category: ViolationCategory.traffic, fineAmount: 500, points: 4, statute: "XX-9101" },
            { code: "SEATBEL2", description: "Not wearing a seatbelt", category: ViolationCategory.equipment, fineAmount: 50, points: 1, statute: "XX-2345" },
            { code: "PARKIL2", description: "Illegal parking", category: ViolationCategory.parking, fineAmount: 75, points: 1, statute: "XX-6789" }
        ]);

        serviceRegistry.registerService(violationLookupService.name, violationLookupService);

        return Promise.resolve();
    }
}