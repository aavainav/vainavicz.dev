/**
 * The keys identifying each of the record's value lists in the value list controller's cache.
 *
 * Fields sharing a list share a key - the agency and stop counties are both `county`, the person's licensed
 * state and the vehicle's are both `state` - so a list is loaded once per form no matter how many selects are
 * bound to it.
 */
export const ValueListCacheKey = {
    county: "county",
    gender: "gender",
    race: "race",
    state: "state",
    vehicleMake: "vehicle-make"
} as const;

/**
 * Identifies the model list belonging to a make.
 *
 * The make's code is part of the key, so each make's models are cached separately and, more importantly, so that
 * choosing a different make changes the key the model select is bound to. That change is what makes the select
 * reload, which is the whole of the make/model dependency: no field needs to know that another field exists.
 */
export function getVehicleModelCacheKey(makeCode: string): string {
    return `vehicle-model:${makeCode}`;
}
