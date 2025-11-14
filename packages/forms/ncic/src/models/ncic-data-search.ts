import { z } from "zod";
import { INcicDataItem } from "./ncic-data-item";

export enum NcicSearchType {
    person = "person",
    vehicle = "vehicle"
}

export interface INcicDataSearchResultError {
    field: string;
    message: string;
}

export interface INcicDataSearchResults {
    success: boolean;
    errors: INcicDataSearchResultError[];
    results: INcicDataItem[];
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