import { z, ZodSafeParseResult } from "zod";

export enum NcicSearchType {
    person = "person",
    vehicle = "vehicle"
}

export const NcicPersonDataSearchSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().optional()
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
    const result = NcicPersonDataSearchSchema.safeParse(data);
    logValidationErrors(result);
    
    return result.success;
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
    const result = NcicVehicleDataSearchSchema.safeParse(data);
    logValidationErrors(result);

    return result.success;
}

// TODO: display validation errors in UI
function logValidationErrors<T>(result: ZodSafeParseResult<T>): void {
    if (result.error && result.error.issues.length > 0) {
        result.error.issues.forEach((issue) => {
            throw new Error(`validation error at ${issue.path.join(".")}: ${issue.message}`);
        });
    }
}