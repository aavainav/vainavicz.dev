import { defineStore } from "pinia";
import { INcicDataItem, NcicDataItemType } from "../models/ncic-data-item";
import { NcicSearchType } from "../models/ncic-data-search";
import NcicService from "../services/ncic-service";

export const useNcicStore = defineStore("ncic", {
    state: () => ({
        loading: false,
        results: Array<INcicDataItem>(),
        ncicService: new NcicService(),
        searchType: NcicSearchType.Person
    }),
    actions: {
        async searchPerson(ssn: string): Promise<Array<INcicDataItem>> {
            this.loading = true;

            const personData = await this.ncicService.getPersonData(ssn);
            this.results = [{ type: NcicDataItemType.Person, data: personData }];

            this.loading = false;

            return this.results;
        },
        async searchVehicle(vin: string): Promise<Array<INcicDataItem>> {
            this.loading = true;

            const vehicleData = await this.ncicService.getVehicleData(vin);
            this.results = [{ type: NcicDataItemType.Vehicle, data: vehicleData }];

            this.loading = false;

            return this.results;
        },
        setSearchType(type: NcicSearchType): void {
            this.searchType = type;
        }
    },
    getters: {
        isLoading: (state) => state.loading,
        getResults: (state) => state.results,
        getNcicService: (state) => state.ncicService,
        getSearchType: (state) => state.searchType
    }
});