import { z } from "zod";

export const schema = z.object({
    firstName: z.string().min(2).max(100),
    middleName: z.string().min(2).max(100).optional(),
    lastName: z.string().min(2).max(100),
    address: z.string().min(5).max(200).optional(),
    city: z.string().min(2).max(100).optional(),
    state: z.string().min(2).max(100).optional(),
    zipCode: z.string().min(5).max(20).optional(),
});

export type ImportablePerson = z.infer<typeof schema>;

export interface IImportablePerson {
    readonly firstName: string;
    readonly middleName?: string;
    readonly lastName: string;
    readonly address?: string;
    readonly city?: string;
    readonly state?: string;
    readonly zipCode?: string;
}

/**
 * Validates the provided `ImportablePerson` data against the defined schema.
 * If the validation fails, an error is thrown with details about the validation failure.
 *
 * @param data - The `ImportablePerson` object to validate.
 * @returns The validated `ImportablePerson` object.
 * @throws {Error} If the validation fails, an error is thrown with the validation error message.
 */
export function validateImportablePerson(data: ImportablePerson): ImportablePerson {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw new Error(`Invalid ImportablePerson data: ${result.error.message}`);
    }

    return result.data;
}