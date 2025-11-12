import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";
import { IService } from "@forms/service-registry";
import { NcicDataItemType } from "../models/ncic-data-item";
import { NcicPersonDataSearch, NcicVehicleDataSearch, isNcicPersonDataSearch, isNcicVehicleDataSearch } from "../models/ncic-data-search";

export interface INcicService extends IService {
    getNcicDataByType(type: NcicDataItemType): Promise<Array<IImportablePerson | IImportableVehicle>>;
    search<T extends NcicPersonDataSearch | NcicVehicleDataSearch>(data: T): Promise<Array<IDraggableItem<IImportablePerson | IImportableVehicle>>>;
}

/**
 * The `NcicService` class provides methods to simulate fetching person and vehicle data
 * based on Social Security Number (SSN) and Vehicle Identification Number (VIN), respectively.
 * This service is intended for demonstration purposes and simulates asynchronous API calls.
 */
export class NcicService implements INcicService {
    public readonly name: string = "ncic-service";

    private readonly ncicData: Map<NcicDataItemType, Array<IImportablePerson | IImportableVehicle>> = new Map<NcicDataItemType, Array<IImportablePerson | IImportableVehicle>>();

    /**
     * Get NCIC (National Crime Information Center) data based on the specified type.
     *
     * @param type - The type of ncic data item, which determines the category of NCIC data to retrieve.
     * @returns An array of importable persons or vehicles associated with the specified type.
     *          If no data is found for the given type, an empty array is returned.
     */
    public async getNcicDataByType(type: NcicDataItemType): Promise<Array<IImportablePerson | IImportableVehicle>> {
        return this.ncicData.get(type) || [];
    }

    /**
     * Performs a search based on the provided NCIC data type and returns a list of draggable items
     * containing either importable person or vehicle data.
     *
     * @template T - The type of NCIC data to search, which can be either `NcicPersonDataSearch` or `NcicVehicleDataSearch`.
     * @param data - The search criteria, which determines whether to fetch person or vehicle data.
     * @returns A promise that resolves to an array of draggable items containing either importable person or vehicle data.
     */
    public async search<T extends NcicPersonDataSearch | NcicVehicleDataSearch>(data: T): Promise<Array<IDraggableItem<IImportablePerson | IImportableVehicle>>> {
        let results: Array<IDraggableItem<IImportablePerson | IImportableVehicle>> = [];

        if (isNcicPersonDataSearch(data)) {
            results = await this.fetchPersonData();
        } else if (isNcicVehicleDataSearch(data)) {
            results = await this.fetchVehicleData();
        }

        return results;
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
} 