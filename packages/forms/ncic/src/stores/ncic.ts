import { defineStore } from "pinia";
import { INcicDataItem } from "../models/ncic-data-item";

export const useNcicStore = defineStore("ncic", {
    state: () => ({
        results: Array<INcicDataItem>()
    }),
    actions: {
    },
    getters: {
    }
});