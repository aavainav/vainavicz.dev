import { IPersonData } from "../models/data/person-data";
import { IVehicleData } from "../models/data/vehicle-data";

export interface INcicService {
    getPersonData(ssn: string): Promise<IPersonData>;
    getVehicleData(vin: string): Promise<IVehicleData>;
}

export default class NcicService implements INcicService {
    getPersonData(ssn: string): Promise<IPersonData> {
        // Simulate an API call to fetch person data based on SSN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ firstName: "John", lastName: "Doe", dateOfBirth: "1990-01-01" });
            }, 1000);
        });
    }

    getVehicleData(vin: string): Promise<IVehicleData> {
        // Simulate an API call to fetch vehicle data based on VIN.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ vin: "1HGCM82633A123456", make: "Toyota", model: "Camry", year: 2020 });
            }, 1000);
        });
    }
}