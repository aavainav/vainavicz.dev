import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";
import { IService } from "@forms/services";
import { NcicDataItemType } from "../models/ncic-data-item";

export interface INcicService extends IService {
    getNcicDataByType(type: NcicDataItemType): Array<IImportablePerson | IImportableVehicle>;

    fetchPersonData(ssn: string): Promise<Array<IDraggableItem<IImportablePerson>>>;
    fetchVehicleData(vin: string): Promise<Array<IDraggableItem<IImportableVehicle>>>;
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
    getNcicDataByType(type: NcicDataItemType): Array<IImportablePerson | IImportableVehicle> {
        return this.ncicData.get(type) || [];
    }

    /**
     * Fetches person data based on the provided Social Security Number (SSN).
     * This method simulates an API call and returns a promise that resolves 
     * with an array of person data objects.
     *
     * @param ssn - The Social Security Number used to fetch person data.
     * @returns A promise that resolves to an array of `IDraggableItem<IImportablePerson>` objects.
     */
    public async fetchPersonData(ssn: string): Promise<Array<IDraggableItem<IImportablePerson>>> {
        // Simulate an API call to fetch person data based on SSN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "Zap", lastName: "Brannigan", address: "123 Main St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "John", middleName: "Michael", lastName: "Doe", address: "456 Elm St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "George", lastName: "Washington", address: "789 Oak St", city: "Springfield", state: "IL", zipCode: "62704" } },
                    { id: crypto.randomUUID(), type: "person", data: { firstName: "Philip", middleName: "J", lastName: "Fry", address: "101 Pine St", city: "Springfield", state: "IL", zipCode: "62704" } }
                ]);
            }, 1000);
        });
    }

    /**
     * Fetches vehicle data based on the provided VIN (Vehicle Identification Number).
     * This method simulates an API call and returns a promise that resolves to an array of vehicle data.
     *
     * @param vin - The Vehicle Identification Number (VIN) used to fetch the vehicle data.
     * @returns A promise that resolves to an array of `IDraggableItem<IImportableVehicle>` objects containing details about the vehicles.
     */
    public async fetchVehicleData(vin: string): Promise<Array<IDraggableItem<IImportableVehicle>>> {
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