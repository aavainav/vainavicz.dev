import { IService } from "@forms/services";
import { IPersonData } from "../models/data/person-data";
import { IVehicleData } from "../models/data/vehicle-data";

export interface INcicService extends IService {
    getPersonData(ssn: string): Promise<Array<IPersonData>>;
    getVehicleData(vin: string): Promise<Array<IVehicleData>>;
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
     * @returns A promise that resolves to an array of `IPersonData` objects.
     */
    public getPersonData(ssn: string): Promise<Array<IPersonData>> {
        // Simulate an API call to fetch person data based on SSN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", dateOfBirth: "1990-01-01" },
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", dateOfBirth: "1990-01-01" },
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", dateOfBirth: "1990-01-01" },
                    { id: crypto.randomUUID(), firstName: "John", lastName: "Doe", dateOfBirth: "1990-01-01" }
                ]);
            }, 1000);
        });
    }

    /**
     * Fetches vehicle data based on the provided VIN (Vehicle Identification Number).
     * This method simulates an API call and returns a promise that resolves to an array of vehicle data.
     *
     * @param vin - The Vehicle Identification Number (VIN) used to fetch the vehicle data.
     * @returns A promise that resolves to an array of `IVehicleData` objects containing details about the vehicles.
     */
    public getVehicleData(vin: string): Promise<Array<IVehicleData>> {
        // Simulate an API call to fetch vehicle data based on VIN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: crypto.randomUUID(), vin: "1HGCM82633A123456", make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), vin: "1HGCM82633A123456", make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), vin: "1HGCM82633A123456", make: "Toyota", model: "Camry", year: 2020 },
                    { id: crypto.randomUUID(), vin: "1HGCM82633A123456", make: "Toyota", model: "Camry", year: 2020 }
                ]);
            }, 1000);
        });
    }
}