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

export function validateImportablePerson(data: ImportablePerson): ImportablePerson {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw new Error(`Invalid ImportablePerson data: ${result.error.message}`);
    }

    return result.data;
}
