import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";
import { IService } from "@forms/service-registry";
import { 
    INcicDataSearchResultError,
    INcicDataSearchResults, 
    NcicPersonDataSearch, 
    NcicPersonDataSearchSchema,
    NcicSearchType, 
    NcicVehicleDataSearch,
    NcicVehicleDataSearchSchema
} from "../models/ncic-data-search";

export interface INcicService extends IService {
    getLastResultsByType(type: NcicSearchType): Promise<INcicDataSearchResults>;
    search<T extends NcicPersonDataSearch | NcicVehicleDataSearch>(type: NcicSearchType, data: T): Promise<INcicDataSearchResults>;
}

/**
 * The `NcicService` class provides methods to simulate fetching person and vehicle data
 * based on Social Security Number (SSN) and Vehicle Identification Number (VIN), respectively.
 * This service is intended for demonstration purposes and simulates asynchronous API calls.
 */
export class NcicService implements INcicService {
    public readonly name: string = "ncic-service";

    private lastResults: Map<NcicSearchType, Array<IDraggableItem<IImportablePerson | IImportableVehicle>>> = new Map();

    /**
     * Retrieves the results of a specific NCIC search type.
     *
     * @param type - The type of NCIC search to retrieve results for.
     * @returns An array of draggable items containing either importable persons or vehicles.
     */
    public async getLastResultsByType(type: NcicSearchType): Promise<INcicDataSearchResults> {
        return { success: true, errors: [], results: this.getResultsByType(type) };
    }

    /**
     * Performs a search based on the provided NCIC data type and returns a list of search results.
     * containing either importable person or vehicle data.
     *
     * @template T - The type of NCIC data to search, which can be either `NcicPersonDataSearch` or `NcicVehicleDataSearch`.
     * @param data - The search criteria, which determines whether to fetch person or vehicle data.
     * @returns A promise that resolves to an array of search results containing either importable person or vehicle data.
     */
    public async search<T extends NcicPersonDataSearch | NcicVehicleDataSearch>(type: NcicSearchType, data: T): Promise<INcicDataSearchResults> {
        if (type === NcicSearchType.person) {
            const validationResult = this.validateNcicDataSearch<NcicPersonDataSearch>(type, <NcicPersonDataSearch>data);
            if (!validationResult.success) {
                return { success: false, errors: validationResult.errors, results: this.getResultsByType(type) };
            }

            const persons = await this.fetchPersonData();
            this.lastResults.set(type, persons);
            return { success: true, errors: [], results: persons };
        }

        if (type === NcicSearchType.vehicle) {
            const validationResult = this.validateNcicDataSearch<NcicVehicleDataSearch>(type, <NcicVehicleDataSearch>data);
            if (!validationResult.success) {
                return { success: false, errors: validationResult.errors, results: this.getResultsByType(type) };
            }

            const vehicles = await this.fetchVehicleData();
            this.lastResults.set(type, vehicles);
            return { success: true, errors: [], results: vehicles };
        }

        return { success: false, errors: [], results: [] };
    }

    private async fetchPersonData(): Promise<Array<IDraggableItem<IImportablePerson>>> {
        // Simulate an API call to fetch person data based on SSN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "Zap", lastName: "Brannigan", address: "123 Main St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "John", middleName: "Michael", lastName: "Doe", address: "456 Elm St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "George", lastName: "Washington", address: "789 Oak St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "Philip", middleName: "J.", lastName: "Fry", address: "101 Pine St", city: "Springfield", state: "IL", zipCode: "62704" } }
                ]);
            }, 1000);
        });
    }

    private async fetchVehicleData(): Promise<Array<IDraggableItem<IImportableVehicle>>> {
        // Simulate an API call to fetch vehicle data based on VIN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), type: "vehicle", data: { make: "Toyota", model: "Camry", year: 2020 } },
                    { id: crypto.randomUUID(), type: "vehicle", data: { make: "Toyota", model: "Camry", year: 2020 } },
                    { id: crypto.randomUUID(), type: "vehicle", data: { make: "Toyota", model: "Camry", year: 2020 } },
                    { id: crypto.randomUUID(), type: "vehicle", data: { make: "Toyota", model: "Camry", year: 2020 } }
                ]);
            }, 1000);
        });
    }

    private validateNcicDataSearch<T extends NcicPersonDataSearch | NcicVehicleDataSearch>(type: NcicSearchType, data: T): { success: boolean, errors: INcicDataSearchResultError[] } {
        if (type === NcicSearchType.person) {
            const result = NcicPersonDataSearchSchema.safeParse(data);
            if (!result.success) {
                return { success: false, errors: result.error.issues.map(issue => ({ field: issue.path.join("."), message: issue.message })) };
            }
        }

        if (type === NcicSearchType.vehicle) {
            const result = NcicVehicleDataSearchSchema.safeParse(data);
            if (!result.success) {
                return { success: false, errors: result.error.issues.map(issue => ({ field: issue.path.join("."), message: issue.message })) };
            }
        }

        return { success: true, errors: [] };
    };

    private getResultsByType(type: NcicSearchType): Array<IDraggableItem<IImportablePerson | IImportableVehicle>> {
        return this.lastResults.get(type) || [];
    }
} 