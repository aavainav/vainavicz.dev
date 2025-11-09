// the bootstrap collapse types reference a JQuery interface/type
declare interface JQuery {}

declare module "bootstrap" {
  export class Tooltip {
    constructor(element: Element | string, options?: any);
    // Add other Bootstrap JS classes if needed
  }
}