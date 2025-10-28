import { IPersonData } from "../models/data/person-data";
import { IVehicleData } from "../models/data/vehicle-data";

export interface INcicService {
    getPersonData(ssn: string): Promise<Array<IPersonData>>;
    getVehicleData(vin: string): Promise<Array<IVehicleData>>;
}

export default class NcicService implements INcicService {
    getPersonData(ssn: string): Promise<Array<IPersonData>> {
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

    getVehicleData(vin: string): Promise<Array<IVehicleData>> {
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