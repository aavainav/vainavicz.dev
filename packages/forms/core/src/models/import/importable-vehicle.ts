import { z } from "zod";

export const schema = z.object({
    make: z.string().min(1).max(100),
    model: z.string().min(1).max(100),
    year: z.number().min(1886).max(new Date().getFullYear() + 1)
});

export type ImportableVehicle = z.infer<typeof schema>;

export interface IImportableVehicle {
    readonly make: string;
    readonly model: string;
    readonly year: number;
}

/**
 * Validates the provided `ImportableVehicle` data against the defined schema.
 * If the validation fails, an error is thrown with details about the validation failure.
 * 
 * @param data - The `ImportableVehicle` object to validate.
 * @returns The validated `ImportableVehicle` object.
 * @throws {Error} If the validation fails, an error is thrown with the validation error message.
 */
export function validateImportableVehicle(data: ImportableVehicle): ImportableVehicle {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw new Error(`Invalid ImportableVehicle data: ${result.error.message}`);
    }

    return result.data;
}