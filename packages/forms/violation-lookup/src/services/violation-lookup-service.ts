import { IService } from "@forms/service-registry";
import { IViolationDetail } from "../models/violation-details";

export interface IViolationLookupResult {
    violations: IViolationDetail[];
    totalCount: number;
}

export interface IViolationLookupService extends IService {
    getViolations(): Promise<IViolationLookupResult>;
    getViolationByCodeOrDescription(code: string, description?: string): Promise<IViolationLookupResult>;
    setViolations(violations: IViolationDetail[]): Promise<void>;
    lookupViolation(searchQuery: string): Promise<IViolationLookupResult>;
    lookupViolationsByCategory(category: string): Promise<IViolationLookupResult>;
}

/**
 * Service for managing and looking up violation details to populate forms.
 * @implements the `IViolationLookupService` interface.
 */
export class ViolationLookupService implements IViolationLookupService {
    readonly name: string = "violation-lookup-service";

    private readonly violations: IViolationDetail[] = [];

    /**
     * Retrieves the list of violation details.
     *
     * @returns {Promise<IViolationLookupResult>} A promise that resolves to an array of violation details.
     */
    public async getViolations(): Promise<IViolationLookupResult> {
        return { violations: this.violations, totalCount: this.violations.length };
    }

    /**
     * Gets violation details based on the provided code and optional description.
     *
     * @param code - The unique code representing the violation.
     * @param description - An optional description of the violation.
     * @returns A promise that resolves to the details of the violation, including
     *          the code, description, fine amount, points, and statute.
     */
    public async getViolationByCodeOrDescription(code: string, description?: string): Promise<IViolationLookupResult> {
        const violations = this.violations.filter(violation => 
            violation.code === code && (description ? violation.description.includes(description) : true)
        );

        return { violations, totalCount: violations.length };
    }

    /**
     * Updates the list of violations by replacing the current list with the provided array of violation details.
     *
     * @param violations - An array of violation details to set. Each item in the array should conform to the `IViolatonDetail` interface.
     * @returns A promise that resolves when the operation is complete.
     */
    public async setViolations(violations: IViolationDetail[]): Promise<void> {
        this.violations.length = 0;
        this.violations.push(...violations);
    }

    /**
     * Looks up violations based on a search query that matches either the code or description.
     *
     * @param searchQuery - The search query string to look up violations.
     * @returns A promise that resolves to an array of violation details matching the search query.
     */
    public async lookupViolation(searchQuery: string): Promise<IViolationLookupResult> {
        const lowerCaseQuery = searchQuery.toLowerCase();
        const violations = this.violations.filter(violation => 
            violation.code.toLowerCase().includes(lowerCaseQuery) ||
            violation.description.toLowerCase().includes(lowerCaseQuery)
        );

        return { violations, totalCount: violations.length };
    }

    /**
     * Look up violations based on a specific category.
     *
     * @param category - The category of the violation.
     * @returns A promise that resolves to an array of violation details.
     */
    public async lookupViolationsByCategory(category: string): Promise<IViolationLookupResult> {
        const violations = this.violations.filter(violation => 
            violation.category === category
        );

        return { violations, totalCount: violations.length };
    }
}