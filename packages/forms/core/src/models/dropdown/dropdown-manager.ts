import { FieldType } from "../field";
import { IFieldMapEntry } from "../field-map-entry";
import { IDropdownItem } from "./dropdown-item";

export enum DropdownItemFormat {
    code = 0,
    description = 1,
    codeAndDescription = 2
}

export enum SortOrder {
    asc = 0,
    desc = 1
}

// TODO: Expand functionality to include sorting and formatting options.
export interface IDropdownOptions {
    itemFormat?: DropdownItemFormat;
    sortOrder?: SortOrder;
}

export interface IDropdownManager {
    readonly fieldMap: Map<string, IFieldMapEntry>;

    filterItems(searchTerm: string): void;
    filterItemsByParent(childDropdownId: string, parentCode: string): void;
}

export default class DropdownManager implements IDropdownManager {
    readonly fieldMap: Map<string, IFieldMapEntry>;
    private dropdownCache: Map<string, IDropdownItem[]> = new Map<string, IDropdownItem[]>();

    constructor(fieldMap: Map<string, IFieldMapEntry>) {
        this.fieldMap = fieldMap;

        this.CacheDropdownItems();
        this.DisableChildDropdowns();
    }

    filterItems(searchTerm: string): void {
        // TODO: Implement filtering logic based on search term.
    }

    filterItemsByParent(childDropdownId: string, parentCode: string): void {
        const child = this.fieldMap.get(childDropdownId)?.field;
        if (!child) return;

        const originalItems = this.dropdownCache.get(childDropdownId) || [];

        if (parentCode === "") {
            child.dropdownItems.splice(0, child.dropdownItems.length, ...originalItems);
            child.value = undefined;
            child.isDisabled = true;
            return;
        }

        const filteredItems = originalItems.filter(item => item.parentCode === parentCode);
        child.dropdownItems.splice(0, child.dropdownItems.length, ...filteredItems);
        child.isDisabled = filteredItems.length === 0;
    }

    private DisableChildDropdowns(): void {
        this.fieldMap.forEach(fieldMapEntry => {
            if (fieldMapEntry.field.type === FieldType.Dropdown && fieldMapEntry.field.childDropdownId) {
                const childField = this.fieldMap.get(fieldMapEntry.field.childDropdownId);
                if (childField && childField.field.isEmpty) {
                    childField.field.isDisabled = true;
                }
            }
        });
    }

    private CacheDropdownItems(): void {
        this.fieldMap.forEach(fieldMapEntry => {
            if (fieldMapEntry.field.type === FieldType.Dropdown) {
                this.dropdownCache.set(fieldMapEntry.field.id, [...fieldMapEntry.field.dropdownItems]);
            }
        });
    }
} 