import { IRuleViolation } from "./rule-violation";

export type ViolationCollectionConstructor = new () => ViolationCollection;

export interface IViolationCollection {
    addViolation(violation: IRuleViolation): void;
    getViolations(): Array<IRuleViolation>;
}

/**
 * Represents a collection of validation rules that can be managed and validated as a group.
 * This class provides methods to add individual violations, combine violation collections,
 * retrieve the list of violations.
 */
export class ViolationCollection implements IViolationCollection {
    private violations: Array<IRuleViolation> = [];

    /**
     * Adds a validation violation to the collection.
     *
     * @param violation - The validation violation to be added.
     */
    public addViolation(violation: IRuleViolation): void {
        this.violations.push(violation);
    }

    /**
     * Retrieves the collection of validation violations.
     *
     * @returns {Array<IRuleViolation>} An array of validation violations.
     */
    public getViolations(): Array<IRuleViolation> {
        return this.violations;
    }
}