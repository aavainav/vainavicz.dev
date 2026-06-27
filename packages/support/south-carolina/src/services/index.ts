import { createService, Singleton } from "@shrub/core";

export const ISouthCarolinaService = createService<ISouthCarolinaService>("support-south-carolina-service");

export interface ISouthCarolinaService {

}

@Singleton
export class SouthCarolinaService implements ISouthCarolinaService {
}