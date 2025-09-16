import FieldModel, { FieldType, FieldTypeMap } from "../field";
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
    readonly fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>;

    filterItems(searchTerm: string): void;
    filterItemsByParent(childDropdownId: string, parentCode: string): void;
}

export default class DropdownManager implements IDropdownManager {
    readonly fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>;
    private dropdownCache: Map<string, IDropdownItem[]> = new Map<string, IDropdownItem[]>();

    constructor(fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>) {
        this.fieldMap = fieldMap;

        this.CacheDropdownItems();
        this.DisableChildDropdowns();
    }

    filterItems(searchTerm: string): void {
        // TODO: Implement filtering logic based on search term.
    }

    filterItemsByParent(childDropdownId: string, parentCode: string): void {
        const child = this.fieldMap.get(childDropdownId);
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
        this.fieldMap.forEach(field => {
            if (field.type === FieldType.Dropdown && field.childDropdownId) {
                const childField = this.fieldMap.get(field.childDropdownId);
                if (childField && childField.isEmpty) {
                    childField.isDisabled = true;
                }
            }
        });
    }

    private CacheDropdownItems(): void {
        this.fieldMap.forEach(field => {
            if (field.type === FieldType.Dropdown) {
                this.dropdownCache.set(field.id, [...field.dropdownItems]);
            }
        });
    }
} 