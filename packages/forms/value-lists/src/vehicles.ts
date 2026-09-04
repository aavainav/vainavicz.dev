import { IValueListOption } from "./model";

/** Loads the vehicle make list, fetching its chunk the first time it is asked for. */
export async function loadVehicleMakes(): Promise<Array<IValueListOption>> {
    const { vehicleMakes } = await import("./generated/vehicle-makes");

    return vehicleMakes;
}

/**
 * Loads the models belonging to the given make code, fetching the model index the first time it is asked for.
 * A blank make code, or one carrying no models, has none.
 */
export async function loadVehicleModels(makeCode: string): Promise<Array<IValueListOption>> {
    // an unselected make is the common case while a record is being filled in, and it is answered without
    // pulling the model index down at all
    if (!makeCode) {
        return [];
    }

    const { vehicleModelsByMake } = await import("./generated/vehicle-models");

    return vehicleModelsByMake[makeCode] ?? [];
}
