import { DraggableItemType } from "@forms/core";
import { NcicSearchType } from "../models/ncic-data-search";

export const getIcon = (type: NcicSearchType | DraggableItemType): string => {
    switch (type) {
        case NcicSearchType.person:
            return "person-vcard";
        case NcicSearchType.vehicle:
            return "truck";
        default:
            return "exclamation-circle";
    }
};