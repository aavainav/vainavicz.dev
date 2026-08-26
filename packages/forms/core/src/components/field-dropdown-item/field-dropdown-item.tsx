import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";
import { IDropdownController } from "../field-dropdown/field-dropdown";

/** Defines an item for the drop down when loading from a set of data-driven items. */
export interface IDropdownItem {
    readonly disabled?: boolean;
    readonly icon?: string;
    /** True to keep the drop down open when the item is clicked; the default is false. */
    readonly keepOpen?: boolean;
    readonly onClick: () => void;
    readonly text: string | (() => string);
    readonly subText?: string | (() => string);
}

interface IFFieldDropdownItemProps {
    readonly controller: IDropdownController;
    readonly item: IDropdownItem;
}

export default function FFieldDropdownItem({ controller, item }: IFFieldDropdownItemProps): React.JSX.Element {
    let text = typeof item.text === "string" ? item.text : item.text();
    let subText = typeof item.subText === "string" ? item.subText : item.subText?.();

    if (!text && subText) {
        text = subText;
        subText = undefined;
    }

    const handleClick = (event: React.MouseEvent): void => {
        event.preventDefault();
        item.onClick();

        if (!item.keepOpen) {
            controller.hideMenu();
        }
    };

    return (
        <a href="#" className={buildClasses("dropdown-item", item.disabled ? "disabled" : "")} onClick={handleClick}>
            <div className="d-flex align-items-center">
                {item.icon && <i className={buildClasses(item.icon, text && subText ? "fs-3" : "", text ? "pe-2" : "")} />}
                {text && subText ? (
                    <div>
                        <div className="lh-1">{text}</div>
                        <small className="lh-1 text-muted d-inline-block">{subText}</small>
                    </div>
                ) : text ? (
                    <div>{text}</div>
                ) : null}
            </div>
        </a>
    );
}
