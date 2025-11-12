import { z } from "zod";

export enum NcicSearchType {
    person = "person",
    vehicle = "vehicle"
}

export const NcicPersonDataSearchSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required")
});

export type NcicPersonDataSearch = z.infer<typeof NcicPersonDataSearchSchema>;

export const NcicVehicleDataSearchSchema = z.object({
    vin: z.string().min(1, "VIN is required"),
    make: z.string().optional()
});

export type NcicVehicleDataSearch = z.infer<typeof NcicVehicleDataSearchSchema>;

/**
 * Determines if the provided data conforms to the `NcicPersonDataSearch` schema.
 *
 * This function uses the `safeParse` method of the `NcicPersonDataSearchSchema`
 * to validate the structure of the input data. If the validation succeeds,
 * the function returns `true`, indicating that the data matches the expected
 * `NcicPersonDataSearch` type.
 *
 * @param data - The data to be checked against the `NcicPersonDataSearch` schema.
 * @returns A boolean value indicating whether the data is a valid `NcicPersonDataSearch`.
 */
export function isNcicPersonDataSearch(data: any): data is NcicPersonDataSearch {
    return NcicPersonDataSearchSchema.safeParse(data).success;
}

/**
 * Determines if the provided data conforms to the `NcicVehicleDataSearch` schema.
 *
 * This function uses the `safeParse` method of the `NcicVehicleDataSearchSchema`
 * to validate the structure of the input data. If the validation is successful,
 * it returns `true`, indicating that the data matches the `NcicVehicleDataSearch` type.
 *
 * @param data - The data to be validated.
 * @returns A boolean value indicating whether the data matches the `NcicVehicleDataSearch` type.
 */
export function isNcicVehicleDataSearch(data: any): data is NcicVehicleDataSearch {
    return NcicVehicleDataSearchSchema.safeParse(data).success;
}