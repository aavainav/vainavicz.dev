import { z } from "zod";

export const schema = z.object({
    firstName: z.string().min(2).max(100),
    middleName: z.string().min(2).max(100).optional(),
    lastName: z.string().min(2).max(100),
    age: z.number().min(0).optional()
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