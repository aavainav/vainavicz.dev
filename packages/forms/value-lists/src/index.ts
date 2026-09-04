export type { IValueListOption } from "./model";

export { counties } from "./generated/counties";
export { raceEthnicities } from "./generated/race-ethnicities";
export { states } from "./generated/states";

// The vehicle make and model data is far larger than every other list put together, and is reached only through
// these loaders, which import it dynamically so it is fetched when a select first needs it rather than when the
// form loads. Never re-export ./generated/vehicle-makes or ./generated/vehicle-models from here: a static export
// folds the data straight back into whichever chunk this barrel lands in, and the split silently stops working.
export { loadVehicleMakes, loadVehicleModels } from "./vehicles";
