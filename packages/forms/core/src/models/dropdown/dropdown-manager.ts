import FieldModel, { FieldType, FieldTypeMap } from "../field";
import { IDropdownItem } from "./dropdown-item";

export enum SortOrder {
    asc = 0,
    desc = 1
}

export enum DropdownItemFormat {
    code = 0,
    description = 1,
    codeAndDescription = 2
}

export interface IDropdownManager {
    readonly fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>;

    filterItems(searchTerm: string, items: Array<IDropdownItem>): Array<IDropdownItem>;
    filterItemsByParent(parentCode: string, items: Array<IDropdownItem>): Array<IDropdownItem>;
}

export default class DropdownManager implements IDropdownManager {
    readonly fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>;

    constructor(fieldMap: Map<string, FieldModel<FieldTypeMap[FieldType]>>) {
        this.fieldMap = fieldMap;

        this.DisableChildDropdowns();
    }

    filterItems(searchTerm: string, items: Array<IDropdownItem>): Array<IDropdownItem> {
        return items.filter(item => item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    filterItemsByParent(parentCode: string, items: Array<IDropdownItem>): Array<IDropdownItem> {
        return items.filter(item => item.parentCode === parentCode);
    }

    private DisableChildDropdowns(): void {
        this.fieldMap.forEach(field => {
            if (field.type === FieldType.Dropdown && field.childDropdownId) {
                const childField = this.fieldMap.get(field.childDropdownId);
                if (childField && childField.isEmpty) {
                    field.isDisabled = true;
                } else {
                    field.isDisabled = false;
                }
            }
        });
    }
} 