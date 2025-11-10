// the bootstrap collapse types reference a JQuery interface/type
declare interface JQuery {}

declare module "bootstrap" {
  export class Dropdown {
    constructor(element: Element | string, options?: any);
  }
}