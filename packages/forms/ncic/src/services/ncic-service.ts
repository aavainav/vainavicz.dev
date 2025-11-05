import { IImportablePerson, IImportableVehicle } from "@forms/core";
import { IService } from "@forms/services";

export interface INcicService extends IService {
    getPersonData(ssn: string): Promise<Array< IImportablePerson>>;
    getVehicleData(vin: string): Promise<Array< IImportableVehicle>>;
}

/**
 * The `NcicService` class provides methods to simulate fetching person and vehicle data
 * based on Social Security Number (SSN) and Vehicle Identification Number (VIN), respectively.
 * This service is intended for demonstration purposes and simulates asynchronous API calls.
 */
export class NcicService implements INcicService {
    public readonly name: string = "ncic-service";

    /**
     * Retrieves person data based on the provided Social Security Number (SSN).
     * This method simulates an API call and returns a promise that resolves 
     * with an array of person data objects.
     *
     * @param ssn - The Social Security Number used to fetch person data.
     * @returns A promise that resolves to an array of `IImportablePerson` objects.
     */
    public getPersonData(ssn: string): Promise<Array<IImportablePerson>> {
        // Simulate an API call to fetch person data based on SSN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", age: 30 },
                    { id: crypto.randomUUID(), firstName: "John", middleName: "Michael", lastName: "Doe", age: 30 },
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", age: 30 },
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", age: 30 }
                ]);
            }, 1000);
        });
    }

    /**
     * Fetches vehicle data based on the provided VIN (Vehicle Identification Number).
     * This method simulates an API call and returns a promise that resolves to an array of vehicle data.
     *
     * @param vin - The Vehicle Identification Number (VIN) used to fetch the vehicle data.
     * @returns A promise that resolves to an array of `IImportableVehicle` objects containing details about the vehicles.
     */
    public getVehicleData(vin: string): Promise<Array<IImportableVehicle>> {
        // Simulate an API call to fetch vehicle data based on VIN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), make: "Toyota", model: "Camry", year: 2020 }
                ]);
            }, 1000);
        });
    }
} 