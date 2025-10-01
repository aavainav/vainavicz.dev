import { defineStore } from "pinia";
import { INcicDataItem, NcicDataItemType } from "../models/ncic-data-item";
import { NcicSearchType } from "../models/ncic-data-search";
import NcicService from "../services/ncic-service";

export const useNcicStore = defineStore("ncic", {
    state: () => ({
        loading: false,
        personResults: Array<INcicDataItem>(),
        vehicleResults: Array<INcicDataItem>(),
        ncicService: new NcicService(),
        activeTab: NcicSearchType.Person
    }),
    actions: {
        async searchPerson(ssn: string): Promise<Array<INcicDataItem>> {
            this.loading = true;

            const personData = await this.ncicService.getPersonData(ssn);
            this.personResults = personData.map(item => ({ type: NcicDataItemType.Person, data: item }));

            this.loading = false;

            return this.personResults;
        },
        async searchVehicle(vin: string): Promise<Array<INcicDataItem>> {
            this.loading = true;

            const vehicleData = await this.ncicService.getVehicleData(vin);
            this.vehicleResults = vehicleData.map(item => ({ type: NcicDataItemType.Vehicle, data: item }));

            this.loading = false;

            return this.vehicleResults;
        },
        setActiveTab(type: NcicSearchType): void {
            this.activeTab = type;
        }
    },
    getters: {
        isLoading: (state) => state.loading,
        getActiveTab: (state) => state.activeTab,
        getPersonResults: (state) => state.personResults,
        getVehicleResults: (state) => state.vehicleResults,
        getNcicService: (state) => state.ncicService
    }
});